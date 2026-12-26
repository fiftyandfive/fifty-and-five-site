'use client';

import { PageHero } from '@/components/ui/PageHero';
import { FACTS } from '@/lib/site-facts';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CASE_STUDIES, VERTICAL_COLOR_HEX } from '@/lib/data/caseStudies';
import Image from 'next/image';
import { GlassCard } from '@/components/ui/GlassCard';
import { CAPTURED, THUMBS } from '@/lib/data/workImages';
import { TiltCard } from '@/components/ui/TiltCard';
import { DurationBadge, VerticalPill } from '@/components/ui/DurationBadge';
import { FilterBar } from '@/components/ui/FilterBar';
import { AnimatedHeadline, SimpleReveal } from '@/components/ui/AnimatedHeadline';
import { MagneticButton } from '@/components/ui/MagneticButton';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'Wine & Spirits', label: 'Wine & Spirits' },
  { value: 'Hospitality', label: 'Hospitality' },
  { value: 'Restaurant', label: 'Restaurant' },
  { value: 'Fitness', label: 'Fitness' },
  { value: 'Tech', label: 'Tech' },
  { value: 'Retail', label: 'Retail' },
  { value: 'CPG', label: 'CPG' },
  { value: 'Finance', label: 'Finance' },
  { value: 'Auto', label: 'Auto' },
];

export function WorkPageContent() {
  const [filter, setFilter] = useState('all');
  const items = useMemo(
    () =>
      filter === 'all'
        ? CASE_STUDIES
        : CASE_STUDIES.filter((c) => c.verticalLabel === filter),
    [filter],
  );

  return (
    <>
      <PageHero tone="bone" layout="stack" size="lg" label={<>The Work</>}
        title={`${FACTS.brandsManaged}+ brands across ${FACTS.verticals} verticals since ${FACTS.founded}.`}
      >
        <SimpleReveal delay={0.2}>
          <p className="mt-6 text-body-lg text-text-secondary max-w-2xl">
            Here&rsquo;s a selection. Every outcome is real
            work, not a recycled pitch-deck statistic.
          </p>
        </SimpleReveal>

        <div className="mt-10">
          <FilterBar options={FILTERS} value={filter} onChange={setFilter} />
        </div>
      </PageHero>

      <section className="container-edge pb-28">
        {items.length === 0 && <p className="text-body-lg text-text-secondary">No case study in this category yet.</p>}
        <div className={`work-mosaic${filter === 'all' ? '' : ' work-mosaic--even'}`}>
          {items.map((cs, i) => {
            const hex = VERTICAL_COLOR_HEX[cs.verticalColor] ?? '#C41E3A';
            return (
              <SimpleReveal key={cs.slug} delay={Math.min(i * 0.05, 0.3)} className="h-full">
                <Link href={`/work/${cs.slug}`} className="flex flex-col h-full group">
                  {THUMBS[cs.slug] ? (
                    <div className="work-thumb">
                      {THUMBS[cs.slug].domain && (
                        <div className="ev-site__bar">
                          <span>{THUMBS[cs.slug].domain}</span>
                          <span>{THUMBS[cs.slug].built ? 'Built by Fifty & Five' : 'Client site'}, captured {CAPTURED}</span>
                        </div>
                      )}
                      <div className="work-thumb__img">
                        <Image
                          src={THUMBS[cs.slug].src}
                          alt={THUMBS[cs.slug].alt}
                          fill
                          priority={i === 0}
                          sizes={i % 6 === 0 ? '(max-width: 1280px) 100vw, 1152px' : '(max-width: 900px) 100vw, 560px'}
                          style={{ objectFit: 'cover', objectPosition: THUMBS[cs.slug].pos ?? 'center' }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="work-thumb work-thumb--type" aria-hidden>
                      {cs.durationBadge}
                    </div>
                  )}
                  <TiltCard tiltStrength={4} className="flex-1 flex flex-col">
                    <GlassCard padded={false} className="flex-1 flex overflow-hidden">
                      <div
                        className="w-1.5 shrink-0 self-stretch transition-all duration-300 group-hover:w-2"
                        style={{ background: hex }}
                        aria-hidden
                      />
                      <div className="flex-1 min-w-0 flex flex-col p-6">
                        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                          <VerticalPill label={cs.verticalLabel} colorKey={cs.verticalColor} />
                          <DurationBadge>{cs.durationBadge}</DurationBadge>
                        </div>
                        <h3 className="mt-7 font-serif text-[28px] leading-[1.1] tracking-[-0.02em]">
                          {cs.client}
                        </h3>
                        <p className="mt-3 text-body text-text-secondary flex-1">{cs.tagline}</p>
                        <div className="mt-6 inline-flex items-center gap-2 text-meta text-accent group-hover:text-accent-light transition-colors">
                          View Case Study
                          <span
                            aria-hidden
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          >
                           
                          </span>
                        </div>
                      </div>
                    </GlassCard>
                  </TiltCard>
                </Link>
              </SimpleReveal>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="container-edge py-20 md:py-28 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-h2 tracking-[-0.02em]">
            Want results like these?
          </h2>
          <p className="mt-4 text-body-lg text-text-secondary">
            Book a 30-min working session. No pitch deck, no proposal until we know it's a fit.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <MagneticButton href="/contact" variant="primary" size="large">
              Talk to our founder about your brand
            </MagneticButton>
            <p className="font-mono text-caption uppercase text-text-tertiary tracking-[0.1em]">
              Typical response: same day
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
