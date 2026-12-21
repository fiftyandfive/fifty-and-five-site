import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CASE_STUDIES, CASE_STUDY_TITLE_HOOKS, getCaseStudy, getNextCaseStudy, VERTICAL_COLOR_HEX } from '@/lib/data/caseStudies';
import { AnimatedHeadline, SimpleReveal } from '@/components/ui/AnimatedHeadline';
import { DurationBadge, VerticalPill } from '@/components/ui/DurationBadge';
import { GlassCard } from '@/components/ui/GlassCard';
import { TiltCard } from '@/components/ui/TiltCard';
import { PlaceholderImage } from '@/components/ui/PlaceholderImage';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { CTASection } from '@/components/layout/CTASection';
import { ProseSections } from '@/components/ui/ProseSection';
import { Marked } from '@/components/ui/Marker';
import { isFigure } from '@/lib/marker';
import { SiteCapture, WorkGallery } from '@/components/ui/Evidence';
import { GALLERY, SITE_CAPTURES } from '@/lib/data/workImages';

// Our own campaign photography (public/images/work). Only real work is shown
// here; case studies without a real photo open with the receipt instead.
const REAL_WORK: Record<string, { src: string; alt: string; pos: string }> = {
  'blaze-pizza': { src: '/images/work/lebron-blaze.jpg', alt: 'LeBron James carrying Blaze Pizza boxes', pos: 'center 25%' },
  'kendall-jackson': { src: '/images/work/kendall-jackson-breckenridge-01.jpg', alt: 'Kendall-Jackson Breckenridge winter shoot', pos: 'center' },
  'resorts-world': { src: '/images/work/resorts-world-lil-jon.jpg', alt: 'Resorts World Bimini Lil Jon concert sweepstakes', pos: 'center 30%' },
  'enterprise-holdings': { src: '/images/work/enterprise-road.jpg', alt: 'Enterprise Rent-A-Car open road', pos: 'center' },
  barsha: { src: '/images/work/barsha.jpg', alt: 'Barsha plated prawns and wine', pos: '60% center' },
  streetstrider: { src: '/images/work/streetstrider-blue-trike-on-beach-1.jpg', alt: 'A blue three wheeled stand up elliptical bike parked on pale sand in side profile.', pos: 'center' },
  mezzacorona: { src: '/images/work/mezzacorona-wine-day.jpg', alt: 'Mezzacorona red wine with a cheese and fruit board', pos: 'center 60%' },
};


// The first metric, split into a large number and the sentence that explains it.
function toReceipt(metric?: string) {
  if (!metric) return null;
  const m = metric.match(/^(~?[$]?[\d.,]+[%xXkKmM+]*\+?)\s+(.*)$/);
  if (m) return { big: m[1], rest: m[2] };
  return { big: '', rest: metric };
}

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cs = getCaseStudy(params.slug);
  if (!cs) return { title: 'Case Study Not Found' };
  const hook = CASE_STUDY_TITLE_HOOKS[cs.slug];
  return {
    title: cs.seoTitle
      ? { absolute: cs.seoTitle }
      : hook
        ? { absolute: `${cs.client} Social Media Case Study | ${hook}` }
        : `${cs.client} | Case Study`,
    description: cs.metaDescription ?? cs.tagline,
    alternates: {
      canonical: `https://fiftyandfive.com/work/${cs.slug}`,
    },
    openGraph: {
      title: `${cs.client}, Social Media Case Study | Fifty & Five`,
      description: cs.tagline,
      url: `https://fiftyandfive.com/work/${cs.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cs.client}, Case Study | Fifty & Five`,
      description: cs.tagline,
    },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = getCaseStudy(params.slug);
  if (!cs) notFound();

  const next = getNextCaseStudy(cs.slug);
  const hex = VERTICAL_COLOR_HEX[cs.verticalColor];
  const nextHex = VERTICAL_COLOR_HEX[next.verticalColor];

  const caseIndex = CASE_STUDIES.findIndex((c) => c.slug === cs.slug);
  const caseNumber = String(caseIndex + 1).padStart(2, '0');
  const receipt = toReceipt(cs.metrics?.[0]);

  // Three more studies, cycling from the one after `next` so this block never
  // just repeats the Next card above it.
  const alsoSee = Array.from(
    { length: Math.min(3, Math.max(0, CASE_STUDIES.length - 2)) },
    (_, i) => CASE_STUDIES[(caseIndex + 2 + i) % CASE_STUDIES.length],
  ).filter((o) => o.slug !== cs.slug && o.slug !== next.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fiftyandfive.com/' },
              { '@type': 'ListItem', position: 2, name: 'Our Work', item: 'https://fiftyandfive.com/work' },
              { '@type': 'ListItem', position: 3, name: cs.client, item: `https://fiftyandfive.com/work/${cs.slug}` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            '@id': `https://fiftyandfive.com/work/${cs.slug}`,
            name: `${cs.client} case study`,
            headline: `${cs.client} case study`,
            about: cs.industry,
            description: cs.tagline,
            author: { '@type': 'Organization', name: 'Fifty & Five', '@id': 'https://fiftyandfive.com/#organization' },
            publisher: { '@id': 'https://fiftyandfive.com/#organization' },
            image: `https://fiftyandfive.com/work/${cs.slug}/opengraph-image`,
            mainEntityOfPage: `https://fiftyandfive.com/work/${cs.slug}`,
            keywords: [cs.client, cs.industry, cs.verticalLabel, ...cs.services, ...cs.platforms].join(', '),
          }),
        }}
      />
      {/* HERO: real work first, then the receipt */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20">
        <div className="container-edge max-w-[1280px]">
          <Link href="/work" className="text-[15px] text-text-tertiary hover:text-text-primary underline underline-offset-4">
            Back to work
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <VerticalPill label={cs.verticalLabel} colorKey={cs.verticalColor} />
            <DurationBadge>{cs.durationBadge}</DurationBadge>
            <span className="text-[15px] text-text-tertiary">Case {caseNumber}, {cs.verticalLabel}</span>
          </div>
          <AnimatedHeadline
            as="h1"
            text={cs.client}
            className="mt-6 font-serif text-display tracking-[-0.03em]"
          />
          <p className="mt-6 text-body-lg text-text-secondary max-w-3xl">{cs.tagline}</p>

          {REAL_WORK[cs.slug] && (
            <figure className="case-hero mt-12">
              <Image
                src={REAL_WORK[cs.slug].src}
                alt={REAL_WORK[cs.slug].alt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: 'cover', objectPosition: REAL_WORK[cs.slug].pos }}
              />
            </figure>
          )}

          {!REAL_WORK[cs.slug] && SITE_CAPTURES[cs.slug] && (
            <div className="case-hero-site">
              <SiteCapture slug={cs.slug} client={cs.client} />
            </div>
          )}

          {receipt && (
            <div className="case-receipt">
              <div>
                {receipt.big && (
                  <b>{isFigure(receipt.big, ` ${receipt.rest}`) ? <mark className="hl">{receipt.big}</mark> : receipt.big}</b>
                )}
                <span>{receipt.rest}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BODY */}
      <section className="container-edge pb-28 md:pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
          <article className="max-w-[680px] text-[18px] leading-[1.75] text-text-primary/90">

            {cs.metrics && cs.metrics.length > 0 && (
              <SimpleReveal>
                <div className="mb-16 rounded-glass border border-glass-border bg-bg-secondary p-6 md:p-8">
                  <div className="font-mono text-caption uppercase text-accent tracking-[0.12em] mb-4">
                    Key Results
                  </div>
                  <ul className="space-y-3">
                    {cs.metrics.map((m, i) => (
                      <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden />
                        <span>
                          <Marked text={m} skip={receipt?.big ? [receipt.big] : []} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SimpleReveal>
            )}

            {GALLERY[cs.slug] && <WorkGallery keys={GALLERY[cs.slug]} />}

            <Section label="01, The Challenge" title="What the brand needed.">
              {cs.challenge}
            </Section>

            <Section label="02, The Approach" title="What Fifty & Five did.">
              {cs.approach}
            </Section>

            <PullQuote>{cs.tagline}</PullQuote>

            <Section label="03, The Outcome" title="What actually happened.">
              {cs.outcome}
            </Section>

            {cs.testimonial && (
              <SimpleReveal>
                <div className="mb-16 rounded-[12px] border border-glass-border bg-bg-secondary p-8 md:p-10">
                  <blockquote className="font-serif text-[22px] md:text-[26px] leading-[1.3] tracking-[-0.02em] text-text-primary">
                    &ldquo;{cs.testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <Image
                      src={cs.testimonial.avatarSrc}
                      alt={cs.testimonial.author}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <a
                        href={cs.testimonial.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] text-text-primary hover:text-accent transition-colors"
                      >
                        {cs.testimonial.author} ↗
                      </a>
                      <div className="text-[13px] text-text-tertiary">{cs.testimonial.title}</div>
                    </div>
                  </div>
                </div>
              </SimpleReveal>
            )}
          </article>

          <aside className="relative">
            <div className="lg:sticky lg:top-28">
              <GlassCard>
                <div className="font-mono text-caption uppercase text-text-tertiary tracking-[0.12em]">
                  Project
                </div>
                <dl className="mt-5 space-y-5 text-meta">
                  <Row label="Industry" value={cs.industry} />
                  <Row label="Duration" value={cs.duration} />
                  <Row
                    label="Services"
                    value={cs.services.join(', ')}
                  />
                  <Row label="Platforms" value={cs.platforms.join(', ')} />
                </dl>
                <div className="mt-8">
                  <MagneticButton href="/contact" variant="primary" size="small" className="w-full">
                    Start a Similar Project
                  </MagneticButton>
                </div>
              </GlassCard>
              {REAL_WORK[cs.slug] && SITE_CAPTURES[cs.slug] && <SiteCapture slug={cs.slug} client={cs.client} />}
            </div>
          </aside>
        </div>
      </section>

      {/* NEXT */}
      <section className="container-edge pb-32">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-8">
          <div className="font-mono text-caption uppercase text-text-tertiary tracking-[0.15em]">
            Next case study
          </div>
          <Link
            href="/work"
            className="font-mono text-meta uppercase tracking-[0.1em] text-accent hover:text-accent-light"
          >
            View all
          </Link>
        </div>
        <Link href={`/work/${next.slug}`} className="block group">
          <TiltCard tiltStrength={4}>
            <GlassCard padded={false} className="flex overflow-hidden">
              <div
                className="w-1.5 shrink-0 self-stretch transition-all duration-300 group-hover:w-2.5"
                style={{ background: nextHex }}
                aria-hidden
              />
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 flex-wrap">
                  <VerticalPill label={next.verticalLabel} colorKey={next.verticalColor} />
                  <DurationBadge>{next.durationBadge}</DurationBadge>
                </div>
                <h3 className="mt-5 font-serif text-[40px] leading-[1.05] tracking-[-0.02em]">
                  {next.client}
                </h3>
                <p className="mt-4 text-body text-text-secondary">{next.tagline}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-meta text-accent group-hover:text-accent-light transition-colors">
                  Read case study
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
      </section>

      {/* MORE WORK. The single "next" ring gave every case study a floor of two
          inbound links, one from here and one from the index. Cycling three
          siblings from this study's position spreads links across the set
          without pointing every page at the same few. */}
      {alsoSee.length > 0 && (
        <section className="container-edge pb-32">
          <div className="font-mono text-caption uppercase text-text-tertiary tracking-[0.15em] mb-8">
            More client work
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-fr">
            {alsoSee.map((o) => (
              <Link key={o.slug} href={`/work/${o.slug}`} className="block h-full group">
                <GlassCard padded={false} className="h-full flex overflow-hidden">
                  <div
                    className="w-1.5 shrink-0 self-stretch transition-all duration-300 group-hover:w-2"
                    style={{ background: VERTICAL_COLOR_HEX[o.verticalColor] ?? '#C41E3A' }}
                    aria-hidden
                  />
                  <div className="flex-1 flex flex-col p-6">
                    <VerticalPill label={o.verticalLabel} colorKey={o.verticalColor} />
                    <h3 className="mt-5 font-serif text-[24px] leading-[1.1] tracking-[-0.02em]">
                      {o.client}
                    </h3>
                    <p className="mt-3 text-body text-text-secondary flex-1">{o.tagline}</p>
                    <div className="mt-5 inline-flex items-center gap-2 text-meta text-accent group-hover:text-accent-light transition-colors">
                      Read case study
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      >
                       
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>
      )}

      {cs.deepDive && cs.deepDive.length > 0 && <ProseSections sections={cs.deepDive} />}

      {cs.faqs && cs.faqs.length > 0 && (
        <>
          <section className="container-edge pb-16 md:pb-24">
            <div className="max-w-3xl">
              <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">
                Frequently asked
              </div>
              <h2 className="mt-4 font-serif text-h2 tracking-[-0.02em]">
                About the {cs.client} engagement.
              </h2>
            </div>
            <div className="mt-10 max-w-3xl space-y-5">
              {cs.faqs.map((f) => (
                <GlassCard key={f.q} className="p-7">
                  <h3 className="font-serif text-[22px] leading-[1.2] text-text-primary">{f.q}</h3>
                  <p className="mt-3 text-body text-text-secondary leading-[1.6]">{f.a}</p>
                </GlassCard>
              ))}
            </div>
          </section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: cs.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              }),
            }}
          />
        </>
      )}

      <CTASection />
    </>
  );
}

function Section({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <SimpleReveal>
      <section className="mb-16">
        <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">
          {label}
        </div>
        <h2 className="mt-3 font-serif text-[32px] leading-[1.15] tracking-[-0.02em]">{title}</h2>
        <p className="mt-5 text-body-lg text-text-secondary leading-[1.75]">{children}</p>
      </section>
    </SimpleReveal>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <SimpleReveal>
      <blockquote className="my-16 pl-6 border-l-2 border-accent font-serif text-[28px] md:text-[34px] leading-[1.2] tracking-[-0.02em] text-text-primary">
        {children}
      </blockquote>
    </SimpleReveal>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-caption uppercase text-text-tertiary tracking-[0.12em]">
        {label}
      </dt>
      <dd className="mt-1 text-meta text-text-primary">{value}</dd>
    </div>
  );
}
