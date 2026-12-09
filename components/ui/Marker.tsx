import { Fragment } from 'react';
import { splitResults } from '@/lib/marker';

/** Copy with its result figures marked. The text itself is unchanged. */
export function Marked({ text, limit = 2, skip = [] }: { text: string; limit?: number; skip?: string[] }) {
  return (
    <>
      {splitResults(text, limit, skip).map((p, i) =>
        p.hl ? (
          <mark key={i} className="hl">
            {p.t}
          </mark>
        ) : (
          <Fragment key={i}>{p.t}</Fragment>
        ),
      )}
    </>
  );
}
