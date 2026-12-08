import type { ReactNode } from 'react';

/* Sitewide editorial pass, 2026-12: one motion language. The homepage phone
   feed and the slow photo zoom are the only motion on the site, so headlines
   and sections now render static. Props are kept so every page compiles
   unchanged; the motion props are accepted and ignored. */

type Props = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'div';
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
};

export function AnimatedHeadline({ text, as = 'h1', className = '' }: Props) {
  const Tag = as;
  const lines = text.split('\n');
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </Tag>
  );
}

export function SimpleReveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  margin?: string;
}) {
  return <div className={className}>{children}</div>;
}
