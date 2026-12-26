type Props = {
  /** Paragraphs. The first is the display line, the rest are set smaller. */
  lines: string[];
  tone?: 'navy' | 'paper' | 'bone' | 'cardinal';
};

/** Lucas in his own voice. The receipts carry the proof; this carries the people. */
export function FounderQuote({ lines, tone = 'navy' }: Props) {
  return (
    <section className={`band tone tone--${tone}`} data-nohl>
      <div className="band__in">
        <figure className="said">
          <blockquote>
            {lines.map((l, i) => (
              <p key={i}>
                <span className={i === 0 ? 'ink' : undefined}>
                  {i === 0 && <>&ldquo;</>}
                {l}
                {i === lines.length - 1 && <>&rdquo;</>}
                </span>
              </p>
            ))}
          </blockquote>
          <figcaption>Lucas Vandenberg, Founding Principal</figcaption>
        </figure>
      </div>
    </section>
  );
}
