import Image from 'next/image';
import type { ReactNode } from 'react';

type Tone = 'cardinal' | 'navy' | 'paper' | 'bone';

type Props = {
  tone?: Tone;
  /** split: copy beside an aside. half: copy beside an edge to edge photo.
   *  bleed: photo across the page, copy under it. center: symmetrical. */
  layout?: 'split' | 'half' | 'half-left' | 'bleed' | 'center' | 'stack';
  label?: ReactNode;
  title: string;
  size?: 'xl' | 'lg' | 'md';
  photo?: { src: string; alt: string; pos?: string };
  aside?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ tone = 'bone', layout = 'split', label, title, size = 'lg', photo, aside, children }: Props) {
  const half = layout === 'half' || layout === 'half-left';
  const img = photo && (
    <div className="ph-photo">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes={half ? '(max-width: 900px) 100vw, 50vw' : '100vw'}
        style={{ objectFit: 'cover', objectPosition: photo.pos ?? 'center' }}
      />
    </div>
  );
  return (
    <section className={`page-hero page-hero--${layout} tone tone--${tone}`}>
      {layout === 'bleed' && img}
      <div className="page-hero__in">
        <div className="page-hero__copy">
          {label && <div className="page-hero__label">{label}</div>}
          <h1 className={`page-hero__h1 page-hero__h1--${size}`}>
            {title.split('\n').map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          {children && <div className="page-hero__body">{children}</div>}
        </div>
        {aside && <div className="page-hero__aside">{aside}</div>}
      </div>
      {half && img}
    </section>
  );
}
