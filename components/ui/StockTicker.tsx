import { CLIENT_LOGOS } from '@/lib/data/clients';

/* Static client strip (2026-12 editorial pass). Same names the scrolling
   ticker carried, set as plain text above the footer: no motion, no fixed bar. */
export function StockTicker() {
  const names = CLIENT_LOGOS.map((c) => c.name);
  return (
    <section aria-label="Selected clients" className="border-t border-glass-border">
      <p className="container-edge max-w-[1280px] py-6 text-[15px] leading-[1.7] text-text-tertiary">
        <span className="text-text-primary font-medium">Selected clients: </span>
        {names.join(', ')}.
      </p>
    </section>
  );
}
