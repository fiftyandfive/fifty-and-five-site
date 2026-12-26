'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { trackEvent } from '@/components/layout/Analytics';

export function StickyCtaButton() {
  const [visible, setVisible] = useState(false);
  // The Speaking page has its own booking form, and the pill would sit on the second booking route.
  const hidden = usePathname() === '/speaking';

  useEffect(() => {
    let last = window.scrollY;
    let up = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        up = y < last;
        last = y;
      }
      // On a phone it would sit on the text being read, so it waits for a scroll back up.
      const phone = window.innerWidth < 768;
      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 600;
      setVisible(y > 600 && !atBottom && (!phone || up));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed z-50 bottom-14 right-6 md:bottom-6 md:right-8"
        >
          <Link
            href="/contact"
            onClick={() => trackEvent('Sticky CTA Click')}
            className="group border border-ink-black bg-bone-white inline-flex items-center gap-3 rounded-full pl-3 pr-5 py-2.5 text-[13px] font-medium text-text-primary"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white font-serif text-[15px]">
              55
            </span>
            <span>Let&rsquo;s talk</span>
            <span
              className="transition-transform duration-300 group-hover:translate-x-0.5 text-accent-light"
              aria-hidden
            >
             
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
