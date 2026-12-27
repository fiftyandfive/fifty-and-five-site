import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { PageHero } from '@/components/ui/PageHero';
import { Receipt } from '@/components/ui/Receipt';
import { SpeakingForm } from '@/components/ui/SpeakingForm';
import { FACTS } from '@/lib/site-facts';

const URL = 'https://fiftyandfive.com/speaking';
const CFT = 'https://cftalent.com/speakers/lucas-vandenberg';
const TITLE = 'Keynote Speaker: AI, Marketing & Teams';
const DESCRIPTION = `Hire Lucas Vandenberg as a keynote speaker on AI, social media and marketing teams. ${FACTS.yearsOperating} years, ${FACTS.brandsManaged}+ brands. Book directly or through Central Florida Talent.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: ['/opengraph-image'], title: `${TITLE} | Fifty & Five`, description: DESCRIPTION, url: URL },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Fifty & Five`, description: DESCRIPTION },
};

const TALKS = [
  {
    name: 'The Fifty & Five Method',
    format: 'Keynote',
    text: 'How to bring AI into your marketing and keep people at the center of it. Lucas shows leadership teams what AI can take on, where human judgment still wins, and how to set up roles so every person works to their strengths.',
  },
  {
    name: 'Brands that last',
    format: 'Keynote',
    text: 'What keeps a brand relevant for a decade instead of a season. Lessons from two ten year programs.',
  },
  {
    name: 'Social media that sells',
    format: 'Keynote or workshop',
    text: 'Turning social from a content calendar into a business result you can measure.',
  },
  {
    name: 'AI without losing your voice',
    format: 'Workshop',
    text: 'Using AI to do more marketing without sounding like everyone else.',
  },
  {
    name: 'Every person in their lane',
    format: 'Leadership teams',
    text: 'A working session that maps your team’s structure and roles, so marketing reaches the whole business.',
  },
];

const TAKEAWAYS = [
  'Which marketing work AI can take in house now, and which it can’t',
  'How to keep your brand voice while using AI at scale',
  'A structure that puts every person in the right lane',
];

const FITS = [
  ['Annual conferences', `Marketing and brand conferences that want ${FACTS.yearsOperating} years of what has worked across ${FACTS.brandsManaged}+ brands.`],
  ['Association meetings', 'Chambers, main street groups, wine and spirits groups, and business associations.'],
  ['Sales kickoffs', 'Brand and franchise kickoffs where field teams need one clear plan for social.'],
  ['Leadership retreats', 'How to restructure marketing so it touches every part of the business.'],
  ['Workshops and training', 'Working sessions on social media and AI for marketing teams, built on real brand programs.'],
  ['Universities', 'Lucas has spoken at UCLA, USC and Loyola Marymount, where he co-taught social media marketing and leadership.'],
];

const FAQS = [
  {
    q: 'How do I book Lucas Vandenberg as a speaker?',
    a: 'Two ways. Send your event details through the form on this page, or book through Central Florida Talent, the Orlando agency that represents him as a keynote speaker.',
  },
  {
    q: 'What does he speak about?',
    a: 'AI in marketing, social media, brands that last, and building teams where every person knows their lane. His signature keynote is The Fifty & Five Method.',
  },
  {
    q: 'What formats are available?',
    a: 'Keynotes, hands on working sessions, and custom programs for marketing and leadership teams.',
  },
];

export default function SpeakingPage() {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: 'Speaking', path: '/speaking' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': `${URL}#service`,
                name: 'Keynote speaking by Lucas Vandenberg',
                serviceType: 'Keynote speaking',
                description: DESCRIPTION,
                url: URL,
                provider: { '@id': 'https://fiftyandfive.com/#lucas-vandenberg' },
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Talks and working sessions',
                  itemListElement: TALKS.map((t) => ({
                    '@type': 'Offer',
                    itemOffered: { '@type': 'Service', name: t.name, description: t.text },
                  })),
                },
              },
              {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              },
            ],
          }),
        }}
      />

      <PageHero
        tone="navy"
        layout="split"
        size="lg"
        label="Keynote speaking"
        title="Hire Lucas Vandenberg for your next event."
        aside={
          <Receipt
            first
            title="Behind the talks"
            groups={[
              [
                { item: 'Blaze Pizza', amount: '10 years', note: 'Day zero to 300+ locations' },
                { item: 'Gruppo Mezzacorona', amount: '10 years', note: 'About 1M followers added' },
                { item: 'Enterprise Holdings', amount: '6 brands', note: 'U.S. and Latin America' },
              ],
              [{ item: 'Classrooms', note: 'UCLA, USC, Loyola Marymount' }],
              [
                { item: 'Brands served', amount: `${FACTS.brandsManaged}+` },
                { item: 'Years in social', amount: FACTS.yearsOperating },
              ],
            ]}
            footer="Keynote. Working session. Custom program."
          />
        }
      >
        <p className="text-body-lg">
          Keynotes and working sessions on AI, marketing, and building a team where every person knows their lane.{' '}
          {FACTS.yearsOperating} years and {FACTS.brandsManaged}+ brands of real programs behind them.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <MagneticButton href="#inquire" variant="primary" size="large" trackName="Speaking Hero CTA">
            Check availability
          </MagneticButton>
          <MagneticButton href={CFT} variant="secondary" size="large" trackName="Speaking Hero CFT">
            Or book at cftalent.com
          </MagneticButton>
        </div>
      </PageHero>

      <section className="band tone tone--paper">
        <div className="band__in band__grid band__grid--top">
          <div>
            <div className="font-mono text-caption uppercase text-accent tracking-[0.15em]">Signature keynote</div>
            <h2>The Fifty &amp; Five Method</h2>
            <p className="lead">
              {TALKS[0].text}
            </p>
          </div>
          <div>
            <h3 className="font-serif text-[22px] leading-[1.2] text-text-primary">What your audience leaves with</h3>
            <ul className="mt-4 space-y-3 text-body-lg text-text-secondary font-[Georgia,serif]">
              {TAKEAWAYS.map((t) => (
                <li key={t} className="flex gap-3 items-start">
                  <span className="mt-[0.6em] w-1.5 h-1.5 bg-accent shrink-0 rotate-45" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-edge split speak-split pt-16 md:pt-24 pb-16 md:pb-20">
        <div>
          <h2 className="font-serif text-h2 tracking-[-0.02em]">More talks, built on real brand programs.</h2>
        </div>
        <div className="talks">
          {TALKS.slice(1).map((t) => (
            <div key={t.name}>
              <h3 className="font-serif text-[24px] leading-[1.2] tracking-[-0.02em] text-text-primary">{t.name}</h3>
              <p className="mt-2 font-mono text-caption text-accent">{t.format}</p>
              <p className="mt-3 text-body-lg text-text-secondary leading-[1.6]">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-edge pb-16 md:pb-24">
        <h2 className="font-serif text-h2 tracking-[-0.02em]">A great fit for</h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {FITS.map(([name, text]) => (
            <div key={name}>
              <h3 className="font-serif text-[22px] leading-[1.2] text-text-primary">{name}</h3>
              <p className="mt-3 text-body text-text-secondary leading-[1.6]">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-body-lg text-text-secondary leading-[1.65]">
          Based in Orlando, Lucas is President of the SoDo Main Street Board and a sponsor of EO Westbridge.
        </p>
      </section>

      <section className="container-edge split speak-split pb-16 md:pb-24">
        <div>
          <h2 className="font-serif text-h2 tracking-[-0.02em]">Before you book</h2>
        </div>
        <div className="talks">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="font-serif text-[22px] leading-[1.2] text-text-primary">{f.q}</h3>
              <p className="mt-3 text-body text-text-secondary leading-[1.6]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className="band tone tone--paper scroll-mt-20">
        <div className="band__in">
          <h2>Two ways to book.</h2>
          <div className="book-two">
            <div className="book-two__cft">
              <h3>Book through Central Florida Talent</h3>
              <div>
                <p className="text-body-lg">
                  Prefer to work with an agency? Central Florida Talent represents Lucas as a keynote speaker and
                  handles the booking for you.
                </p>
                <div className="book-two__actions">
                  <MagneticButton href={`${CFT}#book`} variant="secondary" size="large" trackName="Speaking Book CFT">
                    Book on cftalent.com
                  </MagneticButton>
                  <p className="text-body-lg">
                    <a href="tel:+14073702790">407.370.2790</a>
                    <br />
                    <a href="mailto:info@cftalent.com">info@cftalent.com</a>
                  </p>
                </div>
              </div>
            </div>
            <div id="inquire" className="book-two__inquire scroll-mt-24">
              <div>
                <h3>Inquire and book directly</h3>
                <p className="mt-3 text-body-lg text-text-secondary">
                  Tell us about the event. You will hear back about the date, the fit and the fee.
                </p>
              </div>
              <SpeakingForm talks={TALKS.map((t) => t.name)} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
