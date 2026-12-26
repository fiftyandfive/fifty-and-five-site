'use client';

import { useEffect, useRef, useState } from 'react';
import { MagneticButton } from './MagneticButton';
import { trackEvent, gtagEvent } from '@/components/layout/Analytics';

type State = 'idle' | 'submitting' | 'success' | 'error';

export const EVENT_TYPES = [
  'Annual conference',
  'Association meeting',
  'Sales kickoff',
  'Leadership retreat',
  'Workshop or training',
  'University or class',
  'Something else',
];

const field =
  'mt-2 w-full bg-white border border-[#8d8a80] rounded-lg px-4 py-3 text-[16px] text-text-primary focus:border-accent transition-colors';
/* Safari paints its own gray over a plain select, so the arrow is drawn here. */
const select = `${field} appearance-none pr-10 bg-no-repeat bg-[right_1rem_center] bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='8'%3E%3Cpath%20d='M1%201l5%205%205-5'%20fill='none'%20stroke='%23000'%20stroke-width='1.5'/%3E%3C/svg%3E")]`;
const label = 'font-mono text-caption uppercase text-text-secondary tracking-[0.1em]';

/** Event requests that come straight to Fifty & Five. Sent through /api/contact. */
export function SpeakingForm({ talks }: { talks: string[] }) {
  const [state, setState] = useState<State>('idle');
  const done = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  // The short message replaces a tall form, so bring it into view and read it out.
  useEffect(() => {
    if (state !== 'success') return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [state]);

  if (state === 'success') {
    return (
      <div ref={done} role="status" tabIndex={-1} className="outline-none">
        <h3 className="font-serif text-[32px] leading-[1.1] tracking-[-0.02em]">Request received.</h3>
        <p className="mt-3 text-body-lg text-text-secondary">You will hear back about the date, the fit and the fee.</p>
      </div>
    );
  }

  return (
    <form
      method="post"
      // Safari puts the first missed field under the fixed header. Center it instead.
      onInvalidCapture={(e) => {
        const input = e.target as HTMLElement;
        if (e.currentTarget.querySelector(':invalid') !== input) return;
        requestAnimationFrame(() => input.scrollIntoView({ block: 'center', behavior: 'instant' }));
      }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-5"
      onSubmit={async (e) => {
        e.preventDefault();
        if (sending.current) return;
        const form = e.currentTarget;
        const fd = new FormData(form);
        const v = (k: string) => String(fd.get(k) || '').trim();
        const blank = ['name', 'date', 'city'].find((k) => !v(k));
        if (blank) {
          const input = form.elements.namedItem(blank) as HTMLInputElement;
          input.value = '';
          form.reportValidity();
          return;
        }
        sending.current = true;
        setState('submitting');
        const details = [
          ['Event type', v('eventType')],
          ['Date', v('date')],
          ['City and venue', v('city')],
          ['Audience size', v('audience')],
          ['Talk', v('talk')],
          ['Speaker budget', v('speakerBudget')],
          ['About the event', v('about')],
        ]
          .filter(([, x]) => x)
          .map(([k, x]) => `${k}: ${x}`)
          .join('\n');
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kind: 'speaking',
              name: v('name'),
              email: v('email'),
              company: v('company'),
              message: details,
              honey: v('website'),
              pageUrl: window.location.href,
            }),
          });
          const data = await res.json().catch(() => ({ ok: false }));
          if (!res.ok || !data.ok) throw new Error('Submission failed');
          trackEvent('Speaking Request', { eventType: v('eventType') || '(none)' });
          gtagEvent('generate_lead', { event_category: 'speaking', event_label: v('eventType') || '(none)', value: 1 });
          setState('success');
        } catch {
          setState('error');
        } finally {
          sending.current = false;
        }
      }}
    >
      <label className="block">
        <span className={label}>Name <span className="text-accent">*</span></span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className={label}>Email <span className="text-accent">*</span></span>
        <input name="email" type="email" required autoComplete="email" spellCheck={false} className={field} />
      </label>
      <label className="block">
        <span className={label}>Company or association</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className={label}>Event type <span className="text-accent">*</span></span>
        <select name="eventType" required defaultValue="" className={select}>
          <option value="" disabled>Select one</option>
          {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block">
        <span className={label}>Event date <span className="text-accent">*</span></span>
        <input name="date" required className={field} />
      </label>
      <label className="block">
        <span className={label}>City and venue <span className="text-accent">*</span></span>
        <input name="city" required className={field} />
      </label>
      <label className="block">
        <span className={label}>Audience size</span>
        <input name="audience" className={field} />
      </label>
      <label className="block">
        <span className={label}>Speaker budget</span>
        <input name="speakerBudget" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Talk</span>
        <select name="talk" defaultValue="" className={select}>
          <option value="">Not sure yet</option>
          {talks.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>About the event</span>
        <textarea name="about" rows={4} className={`${field} resize-none`} />
      </label>
      <div aria-hidden className="hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <noscript>
        <p className="sm:col-span-2 text-body">This form needs JavaScript. Email hello@fiftyandfive.com instead.</p>
      </noscript>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <MagneticButton type="submit" variant="primary" size="large">
          {state === 'submitting' ? 'Sending' : 'Check availability'}
        </MagneticButton>
        {state === 'error' && (
          <span role="alert" className="text-meta text-accent">
            That did not send. Try again, or email hello@fiftyandfive.com.
          </span>
        )}
      </div>
    </form>
  );
}
