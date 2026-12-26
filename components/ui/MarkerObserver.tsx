'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { RESULT_RE, isResult, startsClean } from '@/lib/marker';

// Pages that keep their own treatment, or whose content React re-renders.
const SKIP = [/^\/$/, /^\/work$/, /^\/blog/, /^\/audit/, /^\/contact/, /^\/privacy/, /^\/terms/, /^\/demo/, /^\/review/];
const BLOCKS = 'p, li, dd, td';
const NEVER = 'a, button, mark, h1, h2, h3, form, nav, script, style, [data-nohl], .cta-close';

function markBlock(el: Element, seen: Set<string>) {
  if (el.querySelector('mark.hl') || el.closest(NEVER)) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode() as Text | null;
  while (node) {
    const parent = node.parentElement;
    if (parent && !parent.closest(NEVER) && parent.closest(BLOCKS) === el) {
      const text = node.data;
      RESULT_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = RESULT_RE.exec(text))) {
        const i = m.index;
        if (!startsClean(text, i)) continue;
        if (!isResult(m[0], text.slice(i + m[0].length, i + m[0].length + 8))) continue;
        if (seen.has(m[0])) continue; // each figure is marked once per page
        seen.add(m[0]);
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + m[0].length);
        const mark = document.createElement('mark');
        mark.className = 'hl';
        range.surroundContents(mark);
        return; // one figure per block keeps the page calm
      }
    }
    node = walker.nextNode() as Text | null;
  }
}

export function MarkerObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let ro: IntersectionObserver | null = null;
    const timer = window.setTimeout(() => {
      const main = document.querySelector('main');
      if (!main) return;
      if (!SKIP.some((re) => re.test(pathname || '/'))) {
        const seen = new Set<string>();
        main.querySelectorAll('mark.hl, .stat-fig').forEach((m) => {
          const text = (m.textContent || '').trim();
          seen.add(text);
          (text.match(RESULT_RE) || []).forEach((fig) => seen.add(fig)); // "3+ yrs" counts as "3+"
        });
        main.querySelectorAll(BLOCKS).forEach((el) => markBlock(el, seen));
      }
      const marks = Array.from(main.querySelectorAll<HTMLElement>('mark.hl, .stat-fig'));
      const receipts = Array.from(main.querySelectorAll<HTMLElement>('[data-receipt]'));
      if (!('IntersectionObserver' in window)) {
        [...marks, ...receipts].forEach((el) => el.classList.add('is-in'));
        return;
      }
      io = new IntersectionObserver(
        (entries) => {
          let k = 0;
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            el.style.transitionDelay = `${k * 110}ms`;
            k += 1;
            el.classList.add('is-in');
            io?.unobserve(el);
          });
        },
        { threshold: 0.9, rootMargin: '0px 0px -6% 0px' },
      );
      marks.forEach((el) => io?.observe(el));
      // Hide only what is still below the screen, so nothing on view ever blinks out.
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        receipts.forEach((r) => {
          if (!r.classList.contains('is-in') && r.getBoundingClientRect().top > window.innerHeight) r.classList.add('is-waiting');
        });
      }
      // A receipt is taller than most screens and starts clipped, so watch the space it sits in.
      ro = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          receipts.filter((r) => r.parentElement === e.target).forEach((r) => {
            r.classList.remove('is-waiting');
            r.classList.add('is-in');
          });
          ro?.unobserve(e.target);
        }),
        { threshold: 0.08 },
      );
      new Set(receipts.map((r) => r.parentElement).filter(Boolean)).forEach((el) => ro?.observe(el as Element));
    }, 350);
    return () => {
      window.clearTimeout(timer);
      io?.disconnect();
      ro?.disconnect();
    };
  }, [pathname]);

  return null;
}
