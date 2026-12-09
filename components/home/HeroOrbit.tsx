'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import s from '@/app/home.module.css';

export type OrbitTile = { href: string; src: string; alt: string; name: string; line: string; pos?: string };

/* Client work in orbit around the phone.

   At rest the ring turns slowly, tilted so the near side dips below the phone
   and the far side passes behind it. On a desktop pointer you can drag it.
   On desktop, scrolling the hero flies the camera through a gap in the ring
   and leaves you facing the far wall of work, which then pans as you keep
   scrolling. Every value is a function of scroll progress, so it reverses.

   The first paint is server rendered from the same math with CSS variables for
   the breakpoint-dependent sizes, so nothing jumps when the script takes over. */

const START = 14; // ring angle at load, degrees
const SPEED = 5; // idle rotation, degrees per second
const DEPTH = 1800; // must match .stage perspective
const WALL_R = 700;
const WALL_Z = 770;
const WALL_SCALE = 0.9;
const PAN_TILES = 3;
const NEAR_FADE: [number, number] = [520, 900];

const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function restStyle(i: number, n: number) {
  const theta = START + (i * 360) / n;
  const c = Math.cos(rad(theta));
  return {
    transform: `translate(-50%, -50%) translate3d(0px, var(--ocy), 0px) rotateZ(var(--otz)) rotateX(var(--otx)) rotateY(${theta.toFixed(2)}deg) translateZ(var(--or)) rotateY(${c < 0 ? 180 : 0}deg) scale(var(--os))`,
    opacity: Number((c < 0 ? 1 + 0.55 * c : 1).toFixed(3)),
    zIndex: Math.round(c * 250),
  };
}

export function HeroOrbit({ tiles, children }: { tiles: OrbitTile[]; children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const hero = stage.closest<HTMLElement>('[data-hero]');
    const pin = hero?.querySelector<HTMLElement>('[data-hero-pin]') ?? null;
    const runwayEl = hero?.querySelector<HTMLElement>('[data-hero-runway]') ?? null;
    const copy = hero?.querySelector<HTMLElement>('[data-hero-copy]') ?? null;
    const inside = hero?.querySelector<HTMLElement>('[data-hero-inside]') ?? null;
    const phone = stage.querySelector<HTMLElement>('[data-hero-phone]');
    const els = Array.from(stage.querySelectorAll<HTMLElement>('[data-orbit-tile]'));
    const n = els.length;
    if (!n) return;
    const step = 360 / n;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const m = { R: 290, sc: 0.285, tx: -20, tz: -13, cy: 58, fly: false, runway: 0, start: 0, nav: 0, k: 1 };
    const st = { free: START, vel: 0, hover: false, focus: null as number | null, on: true, last: 0, key: '' };
    const drag = { active: false, moved: false, x0: 0, a0: 0, lx: 0, lt: 0, id: -1 };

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
      }
      st.key = '';
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!st.on) {
        st.last = now;
        return;
      }
      const dt = Math.min(50, now - (st.last || now)) / 1000;
      st.last = now;
      const p = m.fly ? clamp((window.scrollY - m.start) / m.runway) : 0;
      if (p > 0.01 && !upgraded) upgrade();

      if (!drag.active) {
        if (st.focus !== null && p < 0.05) {
          const target = st.free + ((((-st.focus * step - st.free) % 360) + 540) % 360) - 180;
          st.free += (target - st.free) * Math.min(1, dt * 6);
          st.vel = 0;
        } else {
          if (!reduce.matches && !st.hover && p < 0.01) st.free += SPEED * dt;
          st.free += st.vel * dt;
          st.vel *= Math.exp(-dt * 2.6);
          if (Math.abs(st.vel) < 0.5) st.vel = 0;
        }
      }

      const e = ease(clamp(p / 0.6));
      const snap = Math.round((st.free - step / 2) / step) * step + step / 2;
      const pan = smooth(clamp((p - 0.55) / 0.45)) * step * PAN_TILES;
      const angle = st.free + (snap - st.free) * smooth(clamp(p / 0.3)) + pan;

      const key = `${angle.toFixed(2)}|${p.toFixed(4)}`;
      if (key === st.key) return;
      st.key = key;

      const R = lerp(m.R, WALL_R * m.k, e);
      const tx = lerp(m.tx, 0, e);
      const tz = lerp(m.tz, 0, e);
      const cz = lerp(0, WALL_Z * m.k, e);
      const sc = lerp(m.sc, WALL_SCALE * m.k, e);
      const nearK = lerp(1, m.k, e);
      let cx = 0;
      let cy = m.cy;
      if (e > 0) {
        const r = stage.getBoundingClientRect();
        const targetY = m.nav + (window.innerHeight - m.nav) / 2 - 18;
        cx = lerp(0, window.innerWidth / 2 - (r.left + r.width / 2), e);
        cy = lerp(m.cy, targetY - (r.top + r.height / 2), e);
      }
      const cosTx = Math.cos(rad(tx));

      stage.style.perspectiveOrigin = e > 0 ? `calc(50% + ${cx.toFixed(1)}px) calc(50% + ${cy.toFixed(1)}px)` : '';
      stage.style.setProperty('--cap', clamp((e - 0.72) / 0.28).toFixed(3));
      stage.style.cursor = p < 0.05 ? '' : 'auto';

      for (let i = 0; i < n; i++) {
        const theta = angle + i * step;
        const c = Math.cos(rad(theta));
        const zw = cz + R * c * cosTx;
        const near = 1 - smooth(clamp((zw - NEAR_FADE[0] * nearK) / ((NEAR_FADE[1] - NEAR_FADE[0]) * nearK)));
        const o = lerp(c < 0 ? 1 + 0.55 * c : 1, 1, e) * near;
        const el = els[i];
        el.style.transform = `translate(-50%, -50%) translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, ${cz.toFixed(1)}px) rotateZ(${tz.toFixed(2)}deg) rotateX(${tx.toFixed(2)}deg) rotateY(${theta.toFixed(2)}deg) translateZ(${R.toFixed(1)}px) rotateY(${c < 0 ? 180 : 0}deg) scale(${sc.toFixed(3)})`;
        el.style.opacity = o.toFixed(3);
        el.style.zIndex = String(Math.round(zw));
        el.style.visibility = o < 0.02 ? 'hidden' : '';
      }

      if (phone) {
        const t = smooth(clamp((p - 0.02) / 0.17));
        phone.style.opacity = t > 0 ? (1 - t).toFixed(3) : '';
        phone.style.scale = t > 0 ? (1 - 0.1 * t).toFixed(3) : '';
        phone.style.visibility = t >= 1 ? 'hidden' : '';
      }
      if (copy) {
        const t = smooth(clamp(p / 0.15));
        copy.style.opacity = t > 0 ? (1 - t).toFixed(3) : '';
        copy.style.transform = t > 0 ? `translateY(${(-22 * t).toFixed(1)}px)` : '';
        copy.style.visibility = t >= 1 ? 'hidden' : '';
      }
      if (inside) inside.style.opacity = smooth(clamp((p - 0.5) / 0.16)).toFixed(3);
    };

    const flying = () => m.fly && window.scrollY - m.start > m.runway * 0.05;

    // The ring only needs thumbnails. The wall shows the same photos about four
    // times larger, so on desktop the larger files are fetched once the page has
    // settled (or the moment the fly starts), never in the way of first paint.
    let upgraded = false;
    const upgrade = () => {
      if (upgraded || !m.fly) return;
      upgraded = true;
      const dpr = window.devicePixelRatio || 1;
      const sizes = `${Math.round((390 * m.k * Math.min(dpr, 1.5)) / dpr)}px`;
      for (const el of els) {
        const img = el.querySelector('img');
        if (img) img.sizes = sizes;
      }
    };
    let idleTimer = 0;
    const whenSettled = () => {
      idleTimer = window.setTimeout(upgrade, 1800);
    };
    if (document.readyState === 'complete') whenSettled();
    else window.addEventListener('load', whenSettled, { once: true });

    const down = (ev: PointerEvent) => {
      if (flying() || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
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
      const dx = ev.clientX - drag.x0;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        stage.setPointerCapture?.(ev.pointerId);
        stage.dataset.dragging = '1';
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
      if (ev.pointerId !== drag.id) return;
      drag.active = false;
      delete stage.dataset.dragging;
      if (ev.type === 'pointercancel') st.vel = 0;
    };
    const click = (ev: MouseEvent) => {
      if (!drag.moved) return;
      drag.moved = false;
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
      if (el && el.matches(':focus-visible')) st.focus = els.indexOf(el);
    };
    const focusOut = () => {
      st.focus = null;
    };
    const visible = () => {
      st.on = inView && !document.hidden;
    };

    let inView = true;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visible();
    });
    io.observe(hero ?? stage);
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    if (pin) ro.observe(pin);

    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('click', click, true);
    stage.addEventListener('pointerover', over);
    stage.addEventListener('pointerleave', out);
    stage.addEventListener('focusin', focusIn);
    stage.addEventListener('focusout', focusOut);
    document.addEventListener('visibilitychange', visible);
    reduce.addEventListener?.('change', measure);

    measure();
    let raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      window.removeEventListener('load', whenSettled);
      io.disconnect();
      ro.disconnect();
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', up);
      stage.removeEventListener('pointercancel', up);
      stage.removeEventListener('click', click, true);
      stage.removeEventListener('pointerover', over);
      stage.removeEventListener('pointerleave', out);
      stage.removeEventListener('focusin', focusIn);
      stage.removeEventListener('focusout', focusOut);
      document.removeEventListener('visibilitychange', visible);
      reduce.removeEventListener?.('change', measure);
    };
  }, []);

  return (
    <div ref={stageRef} className={s.stage}>
      {children}
      {tiles.map((t, i) => (
        <Link
          key={t.src}
          href={t.href}
          prefetch={false}
          className={s.otile}
          style={restStyle(i, tiles.length)}
          aria-label={`${t.name} case study`}
          draggable={false}
          data-orbit-tile=""
        >
          <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1001px) 140px, 90px" draggable={false} style={{ objectFit: 'cover', objectPosition: t.pos ?? 'center' }} />
          <span className={s.ocap}>
            <b>{t.name}</b>
            <span>{t.line}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
