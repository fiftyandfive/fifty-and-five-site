import Image from 'next/image';
import type { ReactNode } from 'react';
import { ADDRESS_LINE, FACTS } from '@/lib/site-facts';

export type ReceiptLine = { item: ReactNode; amount?: ReactNode; note?: ReactNode };

type Props = {
  /** Groups of lines, separated by a dashed rule. */
  groups: ReceiptLine[][];
  title?: string;
  total?: { item: string; amount: string };
  footer?: ReactNode;
  /** Print the business address under the logo. */
  address?: boolean;
  /** Set when the receipt opens the page, so its logo loads first. */
  first?: boolean;
  className?: string;
};

/**
 * The site's signature: results, client lists and prices printed on a till
 * receipt. Every line must be a fact already published on the page it sits on.
 */
export function Receipt({ groups, title, total, footer, address = false, first = false, className = '' }: Props) {
  return (
    <div className={`receipt ${first ? 'receipt--first is-in' : ''} ${className}`} data-receipt data-nohl>
      <div className="receipt__paper">
        <Image src="/images/brand/logo-cardinal.png" alt="" width={144} height={35} priority={first} className="receipt__logo" />
        {address && (
          <p className="receipt__meta">
            {ADDRESS_LINE}
            <br />
            {FACTS.phoneDisplay}
          </p>
        )}
        {title && <p className="receipt__meta">{title}</p>}
        {groups.map((lines, g) => (
          <ul key={g} className="receipt__lines">
            {lines.map((l, i) => (
              <li key={i}>
                <span className="receipt__row">
                  <span>{l.item}</span>
                  {l.amount !== undefined && <b>{l.amount}</b>}
                </span>
                {l.note && <small>{l.note}</small>}
              </li>
            ))}
          </ul>
        ))}
        {total && (
          <p className="receipt__total">
            <span>{total.item}</span> <b>{total.amount}</b>
          </p>
        )}
        {footer && <p className="receipt__meta receipt__foot">{footer}</p>}
      </div>
    </div>
  );
}
