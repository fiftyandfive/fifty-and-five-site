import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import Link from 'next/link';
import Image from 'next/image';
import { PageHero } from '@/components/ui/PageHero';
import { Receipt } from '@/components/ui/Receipt';
import { WORK, type WorkImage } from '@/lib/data/workImages';
import { AnimatedHeadline, SimpleReveal } from '@/components/ui/AnimatedHeadline';
import { GlassCard } from '@/components/ui/GlassCard';
import { CTASection } from '@/components/layout/CTASection';
import { VERTICALS } from '@/lib/data/verticals';
import { WorkStrip } from '@/components/ui/Evidence';

export const metadata: Metadata = {
  title: 'Services | Social, Paid, Content, Brand',
  description:
    'Four senior-led practices on one AI-leveraged operating model. Retainers from $4,000 to $50K+/mo, the same senior team at every tier. 222+ brands since 2008.',
  alternates: {
    canonical: 'https://fiftyandfive.com/services',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Services | Social, Paid, Content, Brand | Fifty & Five',
    description: 'Four senior-led practices on one AI-leveraged operating model. Retainers from $4,000 to $50K+/mo, the same senior team at every tier. 222+ brands since 2008.',
    url: 'https://fiftyandfive.com/services',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services | Social, Paid, Content, Brand | Fifty & Five',
    description: 'Four senior-led practices on one AI-leveraged operating model. Retainers from $4,000 to $50K+/mo, the same senior team at every tier. 222+ brands since 2008.',
  },
};

const PILLARS = [
  {
    kicker: 'Strategy first',
    head: 'Month one is discovery. No exceptions.',
    body:
      'Before a logo moves or a campaign launches, we map the category, audit the field, and write the strategic spine the next year hangs from. If month one doesn’t land, we don’t continue, and you keep the work.',
  },
  {
    kicker: 'AI, in the open',
    head: 'We use Claude. We tell you where.',
    body:
      'Frontier models sit on the table, not under it. We use them for synthesis, drafting, and stress-testing, and ship a “how this was made” appendix on every major deliverable.',
  },
  {
    kicker: 'Multicultural by default',
    head: 'Hispanic market mapped on day one.',
    body:
      'Every strategy deck includes cultural positioning analysis for U.S. growth markets. Miami, Houston, LA, Phoenix, San Antonio. Not a translation line item.',
  },
  {
    kicker: 'Principal-led practices',
    head: 'You work directly with us. That’s the deal.',
    body:
      'Every engagement is led by senior leadership. The team that pitches you is the team on the Tuesday call in month seven.',
  },
  {
    kicker: 'Performance + authenticity',
    head: 'ROI without selling the story.',
    body:
      'We measure CAC, LTV, attribution, and the rest, and we refuse to gut the brand to chase a quarter. Both numbers matter. Both get reported.',
  },
];

const CORE_SERVICES = [
  {
    title: 'Social Media Management',
    tag: 'Retainer',
    body:
      'Full-service social media management across Instagram, Facebook, TikTok, LinkedIn, and X. Content strategy, creation, scheduling, community management, and monthly reporting. Everything your social presence needs, managed by the same senior team every month.',
    meta: 'Typical engagement: 8–20 posts/mo per platform, community management, monthly strategy + reporting.',
  },
  {
    title: 'Content Strategy & Creation',
    tag: 'Retainer or Project',
    body:
      'Platform-specific content that actually performs, not recycled blog posts reformatted for Instagram. Original content strategy built on 18 years of pattern recognition across 222+ brands. Photography and video direction included.',
    meta: 'Typical engagement: Monthly content calendars, original creative direction, platform-native content.',
  },
  {
    title: 'Paid Social & Ad Management',
    tag: 'Retainer',
    body:
      'Meta, TikTok, and LinkedIn ad management for brands running $10,000+/mo in media. Management from $4,000/mo. Campaign strategy, creative direction, audience targeting, optimization, and transparent reporting. No hidden fees on ad spend.',
    meta: 'Typical engagement: Campaign strategy, creative, targeting, optimization, weekly reporting.',
  },
];

// One per service, in order. Each photo is used on this page only.
const SERVICE_PHOTOS: WorkImage[] = [WORK.t8, WORK.m10, WORK.rw2];

const RETAINER_TIERS = [
  {
    tier: 'Growth',
    range: '$4,000 – $6,500',
    proof: 'Boutique hospitality · wine & spirits · lifestyle apparel',
  },
  {
    tier: 'Premium',
    range: '$7,500 – $12,000',
    proof: 'Premium wine · regional CPG · resort & destination',
  },
  {
    tier: 'Scale',
    range: '$15K – $25K',
    proof: 'Multi-unit franchise programs · category-leading CPG',
  },
  {
    tier: 'Enterprise',
    range: '$30K – $50K+',
    proof: 'Fortune 500 always-on · multi-brand, multi-market',
  },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: 'Services', path: '/services' }]} />
      <PageHero tone="navy" layout="bleed" size="xl" label="Services" title="What We Do.">
        <p className="text-body-lg">
          Senior-led social media management, content strategy, and paid media, without the
          holding-company markup.
        </p>
        <p className="mt-4 text-body text-text-secondary max-w-2xl">
          We are based in Orlando and work with brands nationally. Local businesses can start
          with{' '}
          <Link href="/orlando-social-media-agency" className="text-accent underline underline-offset-2">
            social media management for Orlando businesses
          </Link>
          , which covers Central Florida clients and pricing.
        </p>
      </PageHero>

      <section className="band">
        <div className="band__in rows">
          {CORE_SERVICES.map((s, i) => (
            <div key={s.title}>
              <Link href={`/work/${SERVICE_PHOTOS[i].slug}`} aria-label={`${SERVICE_PHOTOS[i].client} case study`} className="rows__img block">
                <Image
                  src={SERVICE_PHOTOS[i].src}
                  alt={SERVICE_PHOTOS[i].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 560px"
                  priority={i === 0}
                  style={{ objectFit: 'cover', objectPosition: SERVICE_PHOTOS[i].pos ?? 'center' }}
                />
              </Link>
              <div>
                <div className="font-mono text-caption uppercase text-accent tracking-[0.12em]">{s.tag}</div>
                <h2>{s.title}</h2>
                <p className="mt-6 text-body-lg text-text-secondary leading-[1.65]">{s.body}</p>
                <p className="mt-5 text-body text-text-tertiary leading-[1.6]">{s.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-edge py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">
            What we stand on
          </div>
          <AnimatedHeadline
            as="h2"
            text="Five pillars. Non-negotiable."
            className="mt-4 font-serif text-h2 tracking-[-0.02em]"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PILLARS.map((p, i) => (
            <SimpleReveal key={p.kicker} delay={i * 0.08} className="h-full">
              <GlassCard className="h-full flex flex-col">
                <div className="font-mono text-caption uppercase text-accent tracking-[0.12em]">
                  {p.kicker}
                </div>
                <h3 className="mt-4 font-serif text-[26px] leading-[1.1] tracking-[-0.02em]">
                  {p.head}
                </h3>
                <p className="mt-4 text-body text-text-secondary">
                  {p.body}
                </p>
              </GlassCard>
            </SimpleReveal>
          ))}
        </div>
      </section>

      {/* RETAINER LADDER */}
      <section className="band tone tone--cardinal">
        <div className="band__in band__grid">
          <div>
            <div className="font-mono text-caption uppercase text-text-tertiary tracking-[0.15em]">How we price</div>
            <h2 className="mt-4">The Retainer Ladder. Five tiers. Same model.</h2>
            <p className="lead">
              A growth retainer at $4,000/mo and an enterprise retainer at $50K+/mo do not run on
              different operating principles inside Fifty &amp; Five. They run on the same Senior + AI
              stack. The difference is volume, scope, and channel surface area.
            </p>
            <p className="lead">
              Enterprise programs are scoped, not templated. Blaze Pizza ran as a ten-year national
              program from day zero to 300+ locations. Enterprise Holdings ran six brands across the
              US and LATAM.
            </p>
          </div>
          <Receipt
            title="Retainers, monthly"
            groups={[
              RETAINER_TIERS.map((t) => ({ item: t.tier, amount: t.range, note: t.proof })),
              [{ item: 'Holding-company markup', amount: '$0.00' }],
            ]}
            total={{ item: 'FROM', amount: '$4,000/mo' }}
          />
        </div>
      </section>

      {/* HOW WE WORK — updated to remove banned phrases */}
      <section className="container-edge py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">
              How we work
            </div>
            <h2 className="mt-4 font-serif text-h2 tracking-[-0.02em]">
              Conversation first. Proposal second.
            </h2>
          </div>
          <div className="md:col-span-8 prose-style space-y-6 text-body-lg text-text-secondary leading-[1.75]">
            <p>
              Every engagement starts with a conversation, not a proposal. We&rsquo;ll talk about
              what you&rsquo;re trying to accomplish, where your current social presence stands, and
              whether Fifty &amp; Five is actually the right fit. If it is, you&rsquo;ll get a clear
              scope, a fixed monthly fee, and direct access to the senior team doing the work.
            </p>
          </div>
        </div>
      </section>

      <section className="container-edge py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 auto-rows-fr">
          <SimpleReveal className="h-full">
            <GlassCard className="h-full flex flex-col">
              <div className="font-mono text-caption uppercase text-text-tertiary tracking-[0.12em]">
                What you won&rsquo;t find here
              </div>
              <ul className="mt-5 space-y-4 text-body text-text-secondary">
                <li className="flex gap-3 items-start">
                  <span className="text-text-tertiary mt-1 shrink-0">✕</span>
                  A 40-slide pitch deck.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-text-tertiary mt-1 shrink-0">✕</span>
                  A team of six people where five are coordinators.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-text-tertiary mt-1 shrink-0">✕</span>
                  A Slack channel that goes quiet after month two.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-text-tertiary mt-1 shrink-0">✕</span>
                  A monthly report that takes longer to read than it took to write.
                </li>
              </ul>
            </GlassCard>
          </SimpleReveal>
          <SimpleReveal delay={0.1} className="h-full">
            <GlassCard className="h-full flex flex-col">
              <div className="font-mono text-caption uppercase text-accent tracking-[0.12em]">
                What you will find
              </div>
              <ul className="mt-5 space-y-4 text-body text-text-primary">
                <li className="flex gap-3 items-start">
                  <span className="text-accent mt-1 shrink-0">✓</span>
                  One phone number.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-accent mt-1 shrink-0">✓</span>
                  A dedicated team, start to finish.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-accent mt-1 shrink-0">✓</span>
                  Senior leadership on every account.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-accent mt-1 shrink-0">✓</span>
                  Direct answers.
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-accent mt-1 shrink-0">✓</span>
                  The kind of experience that usually requires a large-agency retainer, at a fraction of the cost.
                </li>
              </ul>
            </GlassCard>
          </SimpleReveal>
        </div>
      </section>

      <WorkStrip set="services-2" layout="duo" />
      {/* Industries We Serve */}
      <section className="container-edge py-20 md:py-28">
        <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">
          Industries we serve
        </div>
        <AnimatedHeadline
          as="h2"
          text="Deep expertise where it matters."
          className="mt-4 font-serif text-h2 tracking-[-0.02em] max-w-3xl"
        />
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {VERTICALS.map((v) => {
            return (
              <Link key={v.slug} href={`/verticals/${v.slug}`}>
                <div
                  className="glass rounded-glass px-4 py-5 transition-colors hover:border-ink-black"
                >
                  <div className="font-serif text-[18px] leading-[1.15] tracking-[-0.015em] text-text-primary">
                    {v.name}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Glossary — AEO-extractable definitions */}
      <section className="container-edge py-20 md:py-28">
        <div className="max-w-3xl">
          <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">
            Glossary
          </div>
          <h2 className="mt-4 font-serif text-h2 tracking-[-0.02em]">
            Terms we use. Defined.
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <SimpleReveal className="h-full">
            <GlassCard className="h-full flex flex-col">
              <h3 className="font-serif text-[22px] leading-[1.2] tracking-[-0.015em]">
                Answer Engine Optimization (AEO)
              </h3>
              <p className="mt-4 text-body text-text-secondary">
                AEO is the practice of optimizing a brand&rsquo;s content and digital presence so that AI search engines (ChatGPT, Claude, Perplexity, Gemini, and Grok) cite the brand in their generated answers. Unlike traditional SEO, AEO focuses on structured, self-contained statements that LLMs can extract and quote directly.
              </p>
            </GlassCard>
          </SimpleReveal>
          <SimpleReveal delay={0.08} className="h-full">
            <GlassCard className="h-full flex flex-col">
              <h3 className="font-serif text-[22px] leading-[1.2] tracking-[-0.015em]">
                AIRO Score
              </h3>
              <p className="mt-4 text-body text-text-secondary">
                The AIRO Score is a 100-point benchmark developed by Fifty &amp; Five that measures a brand&rsquo;s visibility across AI-generated search results. It evaluates citation frequency, answer accuracy, and competitive positioning across five major AI platforms: ChatGPT, Claude, Perplexity, Gemini, and Grok.
              </p>
            </GlassCard>
          </SimpleReveal>
          <SimpleReveal delay={0.16} className="h-full">
            <GlassCard className="h-full flex flex-col">
              <h3 className="font-serif text-[22px] leading-[1.2] tracking-[-0.015em]">
                Recommendation Engineering
              </h3>
              <p className="mt-4 text-body text-text-secondary">
                Recommendation Engineering is the ongoing optimization of a brand&rsquo;s digital footprint so that AI models recommend the brand when users ask for suggestions. It combines structured data, third-party citations, review management, and content strategy to increase the probability of being cited in AI-generated recommendations.
              </p>
            </GlassCard>
          </SimpleReveal>
        </div>
      </section>

      <section className="container-edge pb-16 md:pb-20 text-center">
        <p className="text-body text-text-secondary max-w-2xl mx-auto">
          Not sure which of these you actually need? Run the{' '}
          <Link
            href="/audit-checklist"
            className="text-accent hover:text-accent-light underline underline-offset-2"
          >
            5-minute social media audit checklist
          </Link>{' '}
          first. Ten checks, no email required, and it will tell you whether your gap is strategy,
          content, or conversion before you buy any of it.
        </p>
      </section>

      {/* FAQPage schema for Services */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is Answer Engine Optimization (AEO)?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'AEO is the practice of optimizing a brand’s content and digital presence so that AI search engines (ChatGPT, Claude, Perplexity, Gemini, and Grok) cite the brand in their generated answers. Unlike traditional SEO, AEO focuses on structured, self-contained statements that LLMs can extract and quote directly.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is an AIRO Score?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The AIRO Score is a 100-point benchmark developed by Fifty & Five that measures a brand’s visibility across AI-generated search results. It evaluates citation frequency, answer accuracy, and competitive positioning across five major AI platforms: ChatGPT, Claude, Perplexity, Gemini, and Grok.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is Recommendation Engineering?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Recommendation Engineering is the ongoing optimization of a brand’s digital footprint so that AI models recommend the brand when users ask for suggestions. It combines structured data, third-party citations, review management, and content strategy to increase the probability of being cited in AI-generated recommendations.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does Fifty & Five charge?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Fifty & Five offers four retainer tiers: Growth ($4,000–$6,500/mo), Premium ($7,500–$12,000/mo), Scale ($15,000–$25,000/mo), and Enterprise ($30,000–$50,000+/mo). Every tier runs on the same Senior + AI operating model.',
                },
              },
            ],
          }),
        }}
      />

      <CTASection
        headline="Let&#8217;s see if it&#8217;s a fit."
        body="No proposals until we know it is. Just a conversation about what you're trying to build."
        ctaLabel="Get a custom proposal in 30 minutes"
      />
    </>
  );
}
