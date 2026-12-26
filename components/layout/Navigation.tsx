'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, SITE } from '@/lib/constants';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    // Keep Tab inside the open menu, and hand focus back to the button when it closes.
    const behind = document.querySelectorAll<HTMLElement>('#main, footer');
    behind.forEach((el) => el.setAttribute('inert', ''));
    const button = menuButton.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      behind.forEach((el) => el.removeAttribute('inert'));
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background,backdrop-filter,border-color] duration-300 ${
          scrolled
            ? 'bg-[rgba(255,254,247,0.8)] backdrop-blur-[12px] backdrop-saturate-150 border-b border-glass-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container-edge flex items-center justify-between h-16 md:h-20">
          <Link href="/" aria-label="Fifty & Five home" className="shrink-0">
            <BrandLogo height={22} className="md:scale-110 origin-left" />
          </Link>

          <nav className="hidden lg:flex items-center gap-[18px] xl:gap-8 whitespace-nowrap">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[14px] transition-colors duration-200 ${
                  pathname.startsWith(l.href)
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`tel:${SITE.phone.e164}`}
              className="text-[14px] font-medium text-accent hover:text-accent-light transition-colors duration-200"
            >
              {SITE.phone.display}
            </a>
            <MagneticButton href="/contact" variant="primary" size="small">
              Let&rsquo;s Talk
            </MagneticButton>
          </nav>

          <button
            ref={menuButton}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((o) => !o)}
          >
            <motion.span
              className="block w-6 h-[1.5px] bg-text-primary origin-center"
              animate={open ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-text-primary origin-center"
              animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-menu"
            className="fixed inset-0 z-30 bg-bg-primary lg:hidden overscroll-contain overflow-y-auto"
          >
            <div className="min-h-full container-edge pt-24 pb-8 flex flex-col">
              <nav className="flex flex-col gap-[clamp(12px,2.4vh,24px)] flex-1 pb-6">
                {NAV_LINKS.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={l.href}
                      className="block font-serif text-[clamp(30px,5.4vh,48px)] leading-none text-text-primary tracking-[-0.02em]"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.a
                href={`tel:${SITE.phone.e164}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
                className="mb-4 block text-center font-mono text-caption uppercase text-accent tracking-[0.12em]"
              >
                Call {SITE.phone.display}
              </motion.a>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <MagneticButton href="/contact" variant="primary" size="large" className="w-full">
                  Let&rsquo;s Talk
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
