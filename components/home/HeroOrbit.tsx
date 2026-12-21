'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import s from '@/app/home.module.css';

export type OrbitTile = { href: string; src: string; alt: string; name: string; line: string; pos?: string; zoom?: number; origin?: string };

/* Client work in orbit around the phone.

   At rest the ring turns slowly, tilted so the near side dips below the phone
   and the far side passes behind it. You can drag it, and a small control
   pauses it. On desktop, scrolling the hero flies the camera through a gap in
   the ring and leaves you facing the far wall of work, which then pans as you
   keep scrolling. The fly-through is a pure function of scroll progress and a
   ring angle frozen on the way in, so it plays back exactly in reverse.

   The first paint is server rendered from the same math with CSS variables for
   the breakpoint-dependent sizes, so nothing jumps when the script takes over.
   The pinned scroll section only exists once this component is running (it sets
   data-fly on the hero), so a slow or failed script leaves an ordinary hero. */

const START = 14; // ring angle at load, degrees
const SPEED = 5; // idle rotation, degrees per second
const DEPTH = 1800; // camera distance; each tile carries its own perspective() so every engine projects it the same way
const WALL_R = 700;
const WALL_Z = 770;
const WALL_SCALE = 0.9;
const PAN_TILES = 3;
const NEAR_FADE: [number, number] = [400, 700];

const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const turn = (d: number) => ((((d % 360) + 540) % 360) - 180); // shortest signed turn, -180..180

// A tile shows its face to the camera until it passes the ring's edge as the
// camera sees it, then turns to face inward. That edge sits at cos = R / distance.
const faces = (c: number, edge: number) => (c < edge ? 180 : 0);

function restStyle(i: number, n: number) {
  const theta = START + (i * 360) / n;
  const c = Math.cos(rad(theta));
  return {
    transform: `translate(0px, var(--ocy)) perspective(${DEPTH}px) translateZ(0px) rotateZ(var(--otz)) rotateX(var(--otx)) rotateY(${theta.toFixed(2)}deg) translateZ(var(--or)) rotateY(${faces(c, 0.15)}deg) scale(var(--os)) translate(-50%, -50%)`,
    opacity: Number((c < 0 ? 1 + 0.55 * c : 1).toFixed(3)),
    zIndex: Math.round(c * 250) || 1,
  };
}

// False until the first mount of this page load. On that first mount the page
// may already have been scrolled while the script was loading.
let mountedBefore = false;

export function HeroOrbit({ tiles, children }: { tiles: OrbitTile[]; children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  pausedRef.current = paused;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const hero = stage.closest<HTMLElement>('[data-hero]');
    const pin = hero?.querySelector<HTMLElement>('[data-hero-pin]') ?? null;
    const runwayEl = hero?.querySelector<HTMLElement>('[data-hero-runway]') ?? null;
    const copy = hero?.querySelector<HTMLElement>('[data-hero-copy]') ?? null;
    const inside = hero?.querySelector<HTMLElement>('[data-hero-inside]') ?? null;
    const phone = stage.querySelector<HTMLElement>('[data-hero-phone]');
    const pauseBtn = stage.querySelector<HTMLElement>('[data-orbit-pause]');
    const els = Array.from(stage.querySelectorAll<HTMLElement>('[data-orbit-tile]'));
    const n = els.length;
    if (!n) return;
    const step = 360 / n;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const firstMount = !mountedBefore;
    mountedBefore = true;

    const m = { R: 290, sc: 0.285, tx: -20, tz: -13, cy: 58, fly: false, runway: 1, start: 0, nav: 80, k: 1 };
    const st = { free: START, vel: 0, snap: null as number | null, fx: 0, hover: false, focus: null as number | null, on: true, last: 0, key: '' };
    const drag = { active: false, moved: false, x0: 0, a0: 0, lx: 0, lt: 0, id: -1 };
    let suppressClickUntil = 0;
    let raf = 0;
    let sizesApplied = '';

    const applySizes = () => {
      if (!m.fly) return;
      const dpr = window.devicePixelRatio || 1;
      const sizes = `${Math.round((390 * m.k * Math.min(dpr, 1.5)) / dpr)}px`;
      if (sizes === sizesApplied) return;
      sizesApplied = sizes;
      for (const el of els) {
        const img = el.querySelector('img');
        if (img) img.sizes = sizes;
      }
    };

    const measure = () => {
      const cs = getComputedStyle(stage);
      const num = (name: string, fallback: number) => {
        const v = parseFloat(cs.getPropertyValue(name));
        return Number.isFinite(v) ? v : fallback;
      };
      m.R = num('--or', 290);
      m.sc = num('--os', 0.285);
      m.tx = num('--otx', -20);
      m.tz = num('--otz', -13);
      m.cy = num('--ocy', 58);
      m.fly = !!(pin && runwayEl && hero && getComputedStyle(runwayEl).display !== 'none');
      if (m.fly && pin && hero) {
        const pinTop = Math.min(0, window.innerHeight - pin.offsetHeight);
        pin.style.setProperty('--pinTop', `${pinTop}px`);
        m.runway = Math.max(1, hero.offsetHeight - pin.offsetHeight);
        m.start = hero.getBoundingClientRect().top + window.scrollY - pinTop;
        const bar = document.querySelector<HTMLElement>('.fixed.top-0');
        m.nav = bar ? clamp(bar.getBoundingClientRect().height, 0, 120) : 80;
        // Size the whole wall to the window: at k = 1 a tile is about 500px tall
        // and three of them sit across a 1440px window.
        m.k = clamp(Math.min((window.innerHeight - m.nav - 96) / 500, window.innerWidth / 1440), 0.6, 1.3);
        if (sizesApplied) applySizes();
      }
      st.key = '';
    };

    const progress = () => (m.fly ? clamp((window.scrollY - m.start) / m.runway) : 0);

    const endDrag = (cancelled: boolean) => {
      if (!drag.active) return;
      drag.active = false;
      delete stage.dataset.dragging;
      if (drag.moved) suppressClickUntil = performance.now() + 350;
      drag.moved = false;
      if (cancelled || reduce.matches) st.vel = 0;
      try {
        stage.releasePointerCapture?.(drag.id);
      } catch {
        /* the capture was already gone */
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!st.on) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - (st.last || now)) / 1000;
      st.last = now;
      const p = progress();
      const flying = p > 0;
      const follow = reduce.matches ? 1 : Math.min(1, dt * 6);

      if (flying) {
        // Freeze the ring for the whole fly-through so it reverses exactly.
        st.vel = 0;
        if (drag.active) endDrag(true);
        if (st.snap === null) st.snap = Math.round((st.free - step / 2) / step) * step + step / 2;
        if (!sizesApplied) applySizes();
      } else {
        st.snap = null;
        if (st.fx) {
          st.free += st.fx; // keep the ring where keyboard focus left it
          st.fx = 0;
        }
        if (!drag.active) {
          if (st.focus !== null) {
            st.free += turn(-st.focus * step - st.free) * follow;
            st.vel = 0;
          } else {
            if (!reduce.matches && !pausedRef.current && !st.hover) st.free += SPEED * dt;
            st.free += st.vel * dt;
            st.vel *= Math.exp(-dt * 2.6);
            if (Math.abs(st.vel) < 0.5) st.vel = 0;
          }
        }
      }

      const e = ease(clamp(p / 0.6));
      let angle = st.free;
      if (flying && st.snap !== null) {
        const pan = smooth(clamp((p - 0.55) / 0.45)) * step * PAN_TILES;
        const base = st.free + (st.snap - st.free) * smooth(clamp(p / 0.3)) + pan;
        // A tile with keyboard focus is brought where it can be seen: to the
        // front while the ring is still a ring, to the middle of the wall after.
        // The offset always takes the short way from where the ring already is,
        // so the tile in focus never swings round through the faded near side.
        const want = st.focus === null ? st.fx - turn(st.fx) : st.fx + turn((p < 0.12 ? 0 : 180) - base - st.fx - st.focus * step);
        st.fx += (want - st.fx) * follow;
        if (Math.abs(want - st.fx) < 0.02) st.fx = st.focus === null ? 0 : want;
        angle = base + st.fx;
      }

      const key = `${angle.toFixed(2)}|${p.toFixed(4)}`;
      if (key === st.key) return;
      st.key = key;

      const R = lerp(m.R, WALL_R * m.k, e);
      const tx = lerp(m.tx, 0, e);
      const tz = lerp(m.tz, 0, e);
      const cz = lerp(0, WALL_Z * m.k, e);
      const sc = lerp(m.sc, WALL_SCALE * m.k, e);
      const nearK = lerp(1, m.k, e);
      const edge = clamp(R / (DEPTH - cz), 0, 0.95);
      let cx = 0;
      let cy = m.cy;
      if (e > 0) {
        const r = stage.getBoundingClientRect();
        const targetY = m.nav + (window.innerHeight - m.nav) / 2 - 18;
        cx = lerp(0, window.innerWidth / 2 - (r.left + r.width / 2), e);
        cy = lerp(m.cy, targetY - (r.top + r.height / 2), e);
      }
      const cosTx = Math.cos(rad(tx));

      stage.style.setProperty('--cap', clamp((e - 0.72) / 0.28).toFixed(3));
      stage.style.cursor = flying ? 'auto' : '';

      for (let i = 0; i < n; i++) {
        const theta = angle + i * step;
        const c = Math.cos(rad(theta));
        const zw = cz + R * c * cosTx;
        const near = 1 - smooth(clamp((zw - NEAR_FADE[0] * nearK) / ((NEAR_FADE[1] - NEAR_FADE[0]) * nearK)));
        const o = lerp(c < 0 ? 1 + 0.55 * c : 1, 1, e) * near;
        const el = els[i];
        el.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) perspective(${DEPTH}px) translateZ(${cz.toFixed(1)}px) rotateZ(${tz.toFixed(2)}deg) rotateX(${tx.toFixed(2)}deg) rotateY(${theta.toFixed(2)}deg) translateZ(${R.toFixed(1)}px) rotateY(${faces(c, edge)}deg) scale(${sc.toFixed(3)}) translate(-50%, -50%)`;
        el.style.opacity = (i === st.focus ? Math.max(o, 0.6) : o).toFixed(3);
        el.style.zIndex = String(Math.round(zw) || (zw < 0 ? -1 : 1));
        el.style.visibility = o < 0.02 && i !== st.focus ? 'hidden' : '';
      }

      const gone = smooth(clamp((p - 0.02) / 0.17));
      if (phone) {
        phone.style.opacity = gone > 0 ? (1 - gone).toFixed(3) : '';
        phone.style.setProperty('--phs', (1 - 0.1 * gone).toFixed(3));
        phone.style.visibility = gone >= 1 ? 'hidden' : '';
      }
      if (pauseBtn) {
        pauseBtn.style.opacity = gone > 0 ? (0.6 * (1 - gone)).toFixed(3) : '';
        pauseBtn.style.visibility = gone >= 1 ? 'hidden' : '';
      }
      if (copy) {
        const t = smooth(clamp(p / 0.15));
        copy.style.opacity = t > 0 ? (1 - t).toFixed(3) : '';
        copy.style.transform = t > 0 ? `translateY(${(-22 * t).toFixed(1)}px)` : '';
        copy.style.visibility = t >= 1 ? 'hidden' : '';
        copy.toggleAttribute('inert', t >= 1);
      }
      if (inside) {
        const t = smooth(clamp((p - 0.5) / 0.16));
        inside.style.opacity = t.toFixed(3);
        inside.style.visibility = t > 0 ? 'visible' : '';
      }
    };

    const startLoop = () => {
      if (raf || !st.on) return;
      st.last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stopLoop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const down = (ev: PointerEvent) => {
      if (drag.active || !ev.isPrimary || progress() > 0) return;
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      if ((ev.target as HTMLElement).closest?.('[data-orbit-pause]')) return;
      drag.active = true;
      drag.moved = false;
      drag.x0 = drag.lx = ev.clientX;
      drag.a0 = st.free;
      drag.lt = ev.timeStamp;
      drag.id = ev.pointerId;
      st.vel = 0;
    };
    const move = (ev: PointerEvent) => {
      if (!drag.active || ev.pointerId !== drag.id) return;
      if (ev.pointerType === 'mouse' && ev.buttons === 0) {
        endDrag(true); // the button came up somewhere we could not see
        return;
      }
      const dx = ev.clientX - drag.x0;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        stage.dataset.dragging = '1';
        try {
          stage.setPointerCapture?.(ev.pointerId);
        } catch {
          /* fine without capture: release is tracked on the window */
        }
      }
      if (!drag.moved) return;
      const k = 0.32;
      st.free = drag.a0 + dx * k;
      const dtm = Math.max(1, ev.timeStamp - drag.lt);
      st.vel = clamp(((ev.clientX - drag.lx) * k * 1000) / dtm, -220, 220);
      drag.lx = ev.clientX;
      drag.lt = ev.timeStamp;
    };
    const up = (ev: PointerEvent) => {
      if (!drag.active || ev.pointerId !== drag.id) return;
      if (ev.timeStamp - drag.lt > 100) st.vel = 0; // held still before letting go
      endDrag(ev.type === 'pointercancel');
    };
    const lostCapture = () => endDrag(false);
    const click = (ev: MouseEvent) => {
      if (performance.now() > suppressClickUntil) return;
      suppressClickUntil = 0;
      ev.preventDefault();
      ev.stopPropagation();
    };
    const over = (ev: PointerEvent) => {
      if (ev.pointerType === 'mouse') st.hover = !!(ev.target as HTMLElement).closest?.('[data-orbit-tile]');
    };
    const out = () => {
      st.hover = false;
    };
    const focusIn = (ev: FocusEvent) => {
      const el = (ev.target as HTMLElement).closest?.('[data-orbit-tile]') as HTMLElement | null;
      let keyboard = true;
      try {
        keyboard = !!el && el.matches(':focus-visible');
      } catch {
        /* older Safari has no :focus-visible; treat focus as keyboard focus */
      }
      st.focus = el && keyboard ? els.indexOf(el) : null;
    };
    const focusOut = () => {
      st.focus = null;
    };

    let inView = true;
    const visible = () => {
      st.on = inView && !document.hidden;
      if (st.on) startLoop();
      else stopLoop();
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visible();
    });
    io.observe(hero ?? stage);
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    if (pin) ro.observe(pin);

    // The pinned section. Turn it on only when adding the scroll runway cannot
    // move what the visitor is looking at: always on an in-app navigation, and
    // on first load only while the end of the hero is still below the fold.
    const canPin = () => !!hero && hero.getBoundingClientRect().bottom >= window.innerHeight - 4;
    const enablePin = () => {
      hero?.setAttribute('data-fly', '');
      measure();
    };
    const pinWhenSafe = () => {
      if (!canPin()) return;
      window.removeEventListener('scroll', pinWhenSafe);
      window.removeEventListener('load', pinWhenSafe);
      enablePin();
    };
    if (!firstMount || canPin()) enablePin();
    else {
      window.addEventListener('scroll', pinWhenSafe, { passive: true });
      window.addEventListener('load', pinWhenSafe, { once: true });
    }

    // The ring only needs thumbnails. The wall shows the same photos about four
    // times larger, so on desktop the larger files are fetched once the page has
    // settled (or the moment the fly starts), never in the way of first paint.
    let settleTimer = 0;
    let idleHandle = 0;
    const whenSettled = () => {
      settleTimer = window.setTimeout(() => {
        if ('requestIdleCallback' in window) idleHandle = window.requestIdleCallback(applySizes, { timeout: 2500 });
        else applySizes();
      }, 1500);
    };
    if (document.readyState === 'complete') whenSettled();
    else window.addEventListener('load', whenSettled, { once: true });

    const pageShow = (ev: PageTransitionEvent) => {
      if (!ev.persisted) return;
      endDrag(true);
      st.hover = false;
      measure();
      visible();
    };

    stage.addEventListener('pointerdown', down);
    stage.addEventListener('lostpointercapture', lostCapture);
    stage.addEventListener('click', click, true);
    stage.addEventListener('pointerover', over);
    stage.addEventListener('pointerleave', out);
    stage.addEventListener('focusin', focusIn);
    stage.addEventListener('focusout', focusOut);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('pageshow', pageShow);
    document.addEventListener('visibilitychange', visible);
    reduce.addEventListener?.('change', measure);
    window.addEventListener('resize', measure);

    measure();
    visible();

    return () => {
      stopLoop();
      window.clearTimeout(settleTimer);
      if (idleHandle && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleHandle);
      window.removeEventListener('load', whenSettled);
      window.removeEventListener('scroll', pinWhenSafe);
      window.removeEventListener('load', pinWhenSafe);
      io.disconnect();
      ro.disconnect();
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('lostpointercapture', lostCapture);
      stage.removeEventListener('click', click, true);
      stage.removeEventListener('pointerover', over);
      stage.removeEventListener('pointerleave', out);
      stage.removeEventListener('focusin', focusIn);
      stage.removeEventListener('focusout', focusOut);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('pageshow', pageShow);
      document.removeEventListener('visibilitychange', visible);
      reduce.removeEventListener?.('change', measure);
      window.removeEventListener('resize', measure);
      delete stage.dataset.dragging;
      copy?.removeAttribute('inert');
      hero?.removeAttribute('data-fly');
    };
  }, []);

  return (
    <div ref={stageRef} className={s.stage} data-paused={paused ? '' : undefined}>
      {children}
      {tiles.map((t, i) => (
        <Link
          key={t.src}
          href={t.href}
          prefetch={false}
          className={s.otile}
          style={restStyle(i, tiles.length)}
          aria-label={`${t.name} case study. ${t.line}.`}
          draggable={false}
          data-orbit-tile=""
        >
          <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1001px) 140px, 90px" draggable={false} style={{ objectFit: 'cover', objectPosition: t.pos ?? 'center', ...(t.zoom ? { transform: `scale(${t.zoom})`, transformOrigin: t.origin ?? 'center' } : null) }} />
          <span className={s.ocap} aria-hidden="true">
            <b>{t.name}</b>
            <span>{t.line}</span>
          </span>
        </Link>
      ))}
      <button
        type="button"
        className={s.opause}
        aria-pressed={paused}
        aria-label={paused ? 'Play the animation' : 'Pause the animation'}
        title={paused ? 'Play' : 'Pause'}
        onClick={() => setPaused((v) => !v)}
        data-orbit-pause=""
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="currentColor">
          {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
        </svg>
      </button>
    </div>
  );
}
