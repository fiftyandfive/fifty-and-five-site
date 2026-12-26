import Image from 'next/image';

type Props = {
  /** Paragraphs. The first is the display line, the rest are set smaller. */
  lines: string[];
  tone?: 'navy' | 'paper' | 'bone' | 'cardinal';
  /** close: cropped to head and shoulders, so the same photo reads differently from page to page. */
  portrait?: boolean | 'close';
};

/** Lucas in his own voice. The receipts carry the proof; this carries the people. */
export function FounderQuote({ lines, tone = 'navy', portrait = false }: Props) {
  return (
    <section className={`band tone tone--${tone}`} data-nohl>
      <div className={`band__in${portrait ? ' said-pair' : ''}`}>
        {portrait && (
          <div className={`said-pair__photo${portrait === 'close' ? ' said-pair__photo--close' : ''}`}>
            <Image
              src="/images/people/lucas-vandenberg.jpg"
              alt="Lucas Vandenberg, Founding Principal of Fifty & Five"
              fill
              sizes="(max-width: 900px) 100vw, 440px"
              style={{ objectFit: 'cover', objectPosition: '50% 15%' }}
            />
          </div>
        )}
        <figure className="said">
          <blockquote>
            {lines.map((l, i) => (
              <p key={i}>
                {i === 0 && <>&ldquo;</>}
                {l}
                {i === lines.length - 1 && <>&rdquo;</>}
              </p>
            ))}
          </blockquote>
          <figcaption>Lucas Vandenberg, Founding Principal</figcaption>
        </figure>
      </div>
    </section>
  );
}
