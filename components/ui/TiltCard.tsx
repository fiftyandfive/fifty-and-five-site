import type { ReactNode } from 'react';

/* Tilt removed in the 2026-12 editorial pass (one motion language). */
type Props = {
  children: ReactNode;
  className?: string;
  tiltStrength?: number;
};

export function TiltCard({ children, className = '' }: Props) {
  return <div className={className}>{children}</div>;
}
