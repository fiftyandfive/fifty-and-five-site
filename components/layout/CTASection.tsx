import { MagneticButton } from '@/components/ui/MagneticButton';
import { SITE } from '@/lib/constants';

type Props = {
  headline?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function CTASection({
  headline = 'Ready to work with the team that\u2019s done this 222 times?',
  body = 'Most agency relationships start with a pitch deck. Ours starts with a conversation. No proposals until we know it\u2019s a fit.',
  ctaLabel = 'Start a Conversation',
  ctaHref = '/contact',
}: Props) {
  return (
    <section className="cta-close">
      <div className="container-edge py-20 md:py-28 max-w-[1280px]">
        <h2 className="cta-close__title">{headline}</h2>
        <div className="cta-close__row">
          <p className="cta-close__body">{body}</p>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href={ctaHref} variant="primary" size="large" trackName="Close CTA">
              {ctaLabel}
            </MagneticButton>
            {ctaHref !== SITE.calendly && (
              <MagneticButton href={SITE.calendly} variant="secondary" size="large" trackName="Close CTA - Run the numbers">
                Run the numbers
              </MagneticButton>
            )}
          </div>
        </div>
        <div className="cta-close__note">
          <a href="/audit">Get your free brand audit</a>
          <p>Typical response time: same day</p>
        </div>
      </div>
    </section>
  );
}
