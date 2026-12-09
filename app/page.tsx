import Image from 'next/image';
import Link from 'next/link';
import { FACTS } from '@/lib/site-facts';
import { SITE } from '@/lib/constants';
import { VERTICALS } from '@/lib/data/verticals';
import { getCaseStudy } from '@/lib/data/caseStudies';
import { ClutchProof } from '@/components/ui/ClutchProof';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { HeroOrbit } from '@/components/home/HeroOrbit';
import { ORBIT, WORK as WORK_IMAGES, type WorkImage } from '@/lib/data/workImages';
import s from './home.module.css';

const VERTICAL_NAMES = VERTICALS.map((v) => v.name).join(', ');
const YEARS = FACTS.yearsOperating;

// Rendered visibly near the foot of the page and as FAQPage schema from this
// one array, so the markup always describes questions a visitor can read.
const HOME_FAQS = [
  {
    q: 'What is Fifty & Five?',
    a: 'Fifty & Five is a boutique senior-led social media and content agency founded in 2008. The agency has managed social media for 222+ brands across 5 continents, including Microsoft, Hasbro, Kendall-Jackson, Mezzacorona, Enterprise Holdings, Warner Bros., Tupperware, Resorts World, and Blaze Pizza.',
  },
  {
    q: 'Where is Fifty & Five located?',
    a: 'Fifty & Five is based at 1001 N Orange Ave in Orlando, Florida, and serves clients across the United States, Latin America, Europe, Asia, and Oceania.',
  },
  {
    q: 'How long has Fifty & Five been in business?',
    a: `Fifty & Five was founded in 2008 by Lucas Vandenberg, which makes ${YEARS} years, and has retained some clients, including Mezzacorona, for over a decade.`,
  },
  {
    q: 'What industries does Fifty & Five specialize in?',
    a: `Fifty & Five works across ${FACTS.verticals} verticals: ${VERTICAL_NAMES}. Wine and spirits is the deepest, with ${FACTS.wineSpiritsBrands} brands.`,
  },
  {
    q: 'How much does Fifty & Five charge?',
    a: 'New retainers start at $4,000/mo. Fractional CMO engagements start at $4,000/mo, month to month, and are scoped to the function, not the deliverable.',
  },
  {
    q: 'What makes Fifty & Five different from other social media agencies?',
    a: 'A boutique, senior-led team with an enterprise client list, including Microsoft, Hasbro, Warner Bros., Enterprise Holdings, and Tupperware. Every account is run by senior practitioners on an AI-leveraged operating model, with no junior account managers.',
  },
  {
    q: 'Does Fifty & Five work with international brands?',
    a: 'Yes. Fifty & Five has worked with brands across 5 continents and 40+ countries, including Mezzacorona (Italy), Penfolds (Australia), Melora (New Zealand), Koenig (Germany), Happy Egg Co. (United Kingdom), Don Papa Rum (Philippines), and the Hong Kong, Korea, and Macau Tourism Boards.',
  },
  {
    q: 'Why hire Fifty & Five instead of a fractional CMO?',
    a: 'Most fractional CMOs hand you a strategy and leave. Most agencies execute without one. Fifty & Five does both: senior marketing leadership that owns the number, plus the team that runs the work. A CMO typically runs one brand over a career. Fifty & Five has led marketing for 222+ brands across five continents since 2008.',
  },
  {
    q: 'We already have a CMO. What does Fifty & Five do for us?',
    a: 'Run the work. Fifty & Five operates as the senior execution arm behind an in-house marketing leader: social, content, paid, and creative, delivered by senior practitioners on named workstreams. Blaze Pizza ran as a ten-year national program on this model, and Enterprise Holdings ran six brands across the US and LATAM. Retainers start at $4,000/mo.',
  },
];

// Real campaign photography from /public/images/work (see _MANIFEST.md).
const FEED = [
  { src: '/images/work/lebron-blaze.jpg', pos: 'center 22%', contain: false, loc: 'Los Angeles, California', cap: 'Blaze Pizza with LeBron James. Ten years, day zero to 300+ locations.', alt: 'LeBron James carrying Blaze Pizza boxes' },
  { src: '/images/work/resorts-world-lil-jon.jpg', pos: 'center', contain: true, loc: 'Resorts World Bimini', cap: 'Lil Jon concert sweepstakes for Resorts World Bimini.', alt: 'Resorts World Bimini Lil Jon concert sweepstakes post' },
  { src: '/images/work/kendall-jackson-breckenridge-02.jpg', pos: 'center', contain: false, loc: 'Breckenridge, Colorado', cap: 'Kendall-Jackson, holidays in Breckenridge.', alt: 'Kendall-Jackson wine on a Breckenridge winter balcony' },
  { src: '/images/work/barsha.jpg', pos: '60% center', contain: false, loc: 'Barsha', cap: 'Barsha. LA Times 101 Best Restaurants, two years running.', alt: 'Barsha plated prawns with wine' },
];

const WORK = [
  { href: '/work/blaze-pizza', src: '/images/work/lebron-blaze.jpg', alt: 'LeBron James carrying Blaze Pizza boxes', title: 'Blaze Pizza with LeBron James', sub: 'Los Angeles, California', pos: 'center 22%', tall: true },
  { href: '/work/kendall-jackson', src: '/images/work/kendall-jackson-breckenridge-01.jpg', alt: 'Kendall-Jackson Breckenridge winter shoot', title: 'Kendall-Jackson', sub: 'Breckenridge, Colorado', pos: 'center' },
  { href: '/work/barsha', src: '/images/work/barsha.jpg', alt: 'Barsha plated prawns and wine', title: 'Barsha', sub: 'LA Times 101 Best Restaurants', pos: '60% center' },
  { href: '/work/resorts-world', src: '/images/work/resorts-world-lil-jon.jpg', alt: 'Resorts World Bimini Lil Jon concert sweepstakes', title: 'Resorts World', sub: 'Lil Jon sweepstakes, Bimini', pos: '50% 30%' },
  { href: '/work/enterprise-holdings', src: '/images/work/enterprise-road.jpg', alt: 'Enterprise Rent-A-Car open road', title: 'Enterprise', sub: 'Automotive', pos: 'center' },
];

// Client work in orbit around the hero phone. Each tile opens its case study.
const ORBIT_TILES = ORBIT.map((o) => {
  const w: WorkImage = WORK_IMAGES[o.key];
  return { href: `/work/${w.slug}`, src: w.src, alt: w.alt, name: o.name, line: o.line, pos: o.pos ?? w.pos, zoom: o.zoom, origin: o.origin };
});

// Timeline positions: (year - 2008) / 18.9 of the width.
const PLATFORMS = [
  { name: 'Instagram', left: 10.6, live: true },
  { name: 'Google+', left: 15.9, width: 42.3, end: 'shut down 2019' },
  { name: 'Vine', left: 26.5, width: 21.2, end: 'shut down 2017' },
  { name: 'Periscope', left: 37, width: 31.7, end: 'shut down 2021' },
];
const AXIS = [2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026];

const VOICES = [
  { href: '/work/barsha', head: 'LA Times Top 101, 2 years running', sub: 'Plus BuzzFeed, Thrillist, NBC LA. All organic.', name: 'Lenora Marouani', title: 'Co-Owner, Barsha', img: '/images/testimonials/lenora-marouani.jpg' },
  { href: '/work/streetstrider', head: 'Influencer engine from zero', sub: 'Natalie Jill, Olympic medalists, 100+ creator deals.', name: 'Matt Kemper', title: 'CMO, StreetStrider', img: '/images/testimonials/matt-kemper.jpg' },
  { href: '/work/blaze-pizza', head: 'Day zero to 300+ locations', sub: '10 years. 600+ daily messages. LeBron and Schwarzenegger integrations.', name: 'Jerry Shen', title: 'Director of Digital Growth, Blaze Pizza', img: '/images/testimonials/jerry-shen.jpg' },
];

const CMO_MENU = [
  { when: 'Every month', what: 'A 60 to 90 minute strategy session. Not a status meeting.' },
  { when: 'Every month', what: 'A written Marketing Command Brief: what moved, what I’m flagging, what’s next.' },
  { when: 'Every month', what: 'One prioritized strategic recommendation, scoped and ready to execute.' },
  { when: 'On call', what: 'Direct text access to me. Not a support queue.' },
];

function Icons() {
  return (
    <>
      <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" aria-hidden="true"><path d="M12 20s-7-4.3-9-8.4C1.4 8.5 3.2 5 6.6 5c2 0 3.6 1.2 4.4 2.6h2C13.8 6.2 15.4 5 17.4 5c3.4 0 5.2 3.5 3.6 6.6C19 15.7 12 20 12 20z" /></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" aria-hidden="true"><path d="M20 12a8 8 0 1 1-3.2-6.4L20 4.5l-.9 3.6A8 8 0 0 1 20 12z" /></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" aria-hidden="true"><path d="M21 4 3 11l7 2 2 7z" /></svg>
      <svg className={s.save} viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" /></svg>
    </>
  );
}

export default function HomePage() {
  const feed = [...FEED, FEED[0]];
  const featured = ['blaze-pizza', 'resorts-world', 'kendall-jackson', 'enterprise-holdings']
    .map((slug) => getCaseStudy(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  return (
    <div className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: HOME_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      {/* HERO */}
      <header className={s.hero} data-hero aria-label="Fifty & Five, senior marketing leadership and execution since 2008">
        <div className={s.pin} data-hero-pin>
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div className={s.copy} data-hero-copy>
            <p className={s.kicker}>
              Senior-led Social Media Marketing since 2008. {FACTS.brandsManaged} brands, {FACTS.continents} continents. Based in Orlando.
            </p>
            <h1 className={s.h1}>We&rsquo;ve run marketing for 222 brands. Yours gets the senior team.</h1>
            <p className={s.tagline} aria-hidden="true">
              <span>CMO strategy.</span>
              <span>Agency execution.</span>
              <span>ROI you can defend.</span>
            </p>
            <p className={s.sub}>Lead the function, run the work, or both.</p>
            <div className={s.ctas}>
              <MagneticButton href={SITE.calendly} variant="primary" size="large" trackName="Hero CTA — Run the numbers">
                Run the numbers
              </MagneticButton>
              <MagneticButton href="/work" variant="secondary" size="large" trackName="Hero CTA — See the work">
                See the work
              </MagneticButton>
              <a className={s.audit} href="/audit">Get your free brand audit</a>
            </div>
            <ClutchProof className={s.clutch} />
          </div>

          <HeroOrbit tiles={ORBIT_TILES}>
            <div className={s.phone} data-hero-phone role="img" aria-label="The Fifty and Five Instagram feed scrolling through client work for Blaze Pizza, Resorts World, Kendall-Jackson and Barsha">
              <div className={s.screen}>
                <div className={s.island} />
                <div className={s.appbar}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                  <div className={s.apptitle}><small>fiftyandfive</small>Posts</div>
                  <span className={s.spacer} />
                </div>
                <div className={s.tabbar} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" /></svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5" /></svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M12 8v8M8 12h8" /></svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M10 9l5 3-5 3z" /></svg>
                  <span className={s.me}><Image src="/images/brand/ampersand-clean.png" alt="" width={11} height={13} /></span>
                </div>
                <div className={s.feedwin} aria-hidden="true">
                  <div className={s.feed}>
                    {feed.map((p, i) => (
                      <article className={s.post} key={i}>
                        <div className={s.ph}>
                          <div className={s.av}><Image src="/images/brand/ampersand-clean.png" alt="" width={15} height={18} /></div>
                          <div className={s.who2}><b>fiftyandfive</b><span>{p.loc}</span></div>
                          <span className={s.dots}>&bull;&bull;&bull;</span>
                        </div>
                        <div className={s.media}>
                          <Image src={p.src} alt="" fill sizes="320px" priority={i === 0} style={{ objectFit: p.contain ? 'contain' : 'cover', objectPosition: p.pos }} />
                        </div>
                        <div className={s.act}><Icons /></div>
                        <div className={s.cap}><b>fiftyandfive</b> {p.cap}</div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </HeroOrbit>
        </div>
        <p className={s.inside} data-hero-inside>Client work, up close. Open any piece to read the case study.</p>
        </div>
        <div className={s.runway} data-hero-runway aria-hidden="true" />
      </header>

      {/* PROOF STRIP, STATS, POSITIONING */}
      <div className={s.wrap}>
        <section className={s.proof}>
          <div>
            <p>
              Fifty &amp; Five is a senior-led social media and marketing agency based in Orlando, Florida. Brands hire us for social
              media strategy, management, content, community, and paid social, and for marketing leadership when they need someone
              to own the plan. Hiring close to home? See{' '}
              <Link href="/orlando-social-media-agency">social media management in Orlando</Link>.
            </p>
            <p className={s.small}>
              Blaze Pizza, a ten-year national program. Gruppo Mezzacorona, ten years across five portfolio brands. Enterprise
              Holdings, six brands across the US and LATAM.
            </p>
          </div>
          <p className={s.brands}>
            <b>Brands we&rsquo;ve worked with</b>
            Warner Bros., Microsoft, SAP, Hasbro, Bain &amp; Company, Discovery Channel, Enterprise, Toys R Us, Resorts World,
            Penfolds, Kendall-Jackson, Unilever, AutoNation, The Irvine Company, Blaze Pizza and Barsha.
          </p>
        </section>

        <div className={s.stats}>
          <div><b>{FACTS.brandsManaged}+</b><span>Brands managed</span></div>
          <div><b>{FACTS.continents}</b><span>Continents, {FACTS.countries}+ countries</span></div>
          <div><b>{YEARS}</b><span>Years social-first</span></div>
          <div><b>{FACTS.avgRetainerYears}+</b><span>Average retainer length, in years</span></div>
        </div>

        <div className={s.pattern}>
          <p>
            {YEARS} years. 222 brands. Five continents. Whatever&rsquo;s in front of you, we&rsquo;ve seen its shape before, and
            we&rsquo;ve seen how it goes wrong.
          </p>
          <p className={s.after}>That&rsquo;s what you&rsquo;re buying. Not a title. Pattern recognition.</p>
        </div>
      </div>

      {/* SELECTED WORK */}
      <section className={s.sec} id="work">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <h2 className={s.big}>Campaigns for brands you know, built by the senior team that actually ran them.</h2>
            <p><Link className={s.more} href="/work">View all work</Link></p>
          </div>
          <div className={s.grid}>
            {WORK.map((w) => (
              <Link key={w.href} href={w.href} className={`${s.tile} ${w.tall ? s.tall : ''}`}>
                <figure>
                  <Image src={w.src} alt={w.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{ objectFit: 'cover', objectPosition: w.pos }} />
                  <figcaption><b>{w.title}</b><span>{w.sub}</span></figcaption>
                </figure>
              </Link>
            ))}
          </div>
          <div className={s.cases}>
            {featured.map((cs) => (
              <Link key={cs.slug} href={`/work/${cs.slug}`} className={s.caseCard}>
                <span>{cs.durationBadge}</span>
                <h3>{cs.client}</h3>
                <p>{cs.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORMS WE'VE OUTLASTED */}
      <section className={`${s.wrap} ${s.tl}`} aria-labelledby="tl">
        <div className={s.tlHead}>
          <h2 id="tl">Platforms we&rsquo;ve outlasted</h2>
          <p>We started before Instagram. Here is what launched and shut down while we kept working.</p>
        </div>
        <div className={s.rows}>
          <div className={`${s.row} ${s.ff}`}>
            <span className={s.name}>Fifty &amp; Five</span>
            <div className={s.bar} style={{ left: 0 }}><span className={s.end}>2008 to today</span></div>
          </div>
          {PLATFORMS.map((p) => (
            <div className={s.row} key={p.name}>
              <span className={s.name}>{p.name}{p.end && <em className={s.mend}>, {p.end}</em>}</span>
              <div
                className={`${s.bar} ${p.live ? s.live : ''}`}
                style={p.live ? { left: `${p.left}%`, right: 0 } : { left: `${p.left}%`, width: `${p.width}%` }}
              >
                {p.end && <span className={s.end}>{p.end}</span>}
              </div>
            </div>
          ))}
          <div className={s.axis} aria-hidden="true">
            {AXIS.map((y) => (
              <span key={y} style={{ left: `${((y - 2008) / 18.9) * 100}%` }}>{y}</span>
            ))}
          </div>
        </div>
        <p className={s.gone}>
          Also gone: Path, Meerkat, Orkut, Yik Yak, Peach, Ello, Friendster, Canary and Posterous. Clubhouse is on life support, MySpace kind of, BeReal sort of. Twitter became X.
        </p>
      </section>

      {/* THE MOAT + RECEIPTS */}
      <section className={`${s.sec} ${s.warm}`}>
        <div className={s.wrap}>
          <div className={s.secHead}>
            <h2 className={s.big}>Most of our clients stay three years or longer.</h2>
            <p>
              When we take a brand on, we don&rsquo;t show up for a quarter. We show up for a decade. Once we hold the brand voice,
              the calendar cadence, the asset library, and the institutional memory of which campaigns worked and why, replacing
              us costs the client 6 to 9 months of rebuild risk.
            </p>
          </div>
          <table className={s.table}>
            <tbody>
              <tr><td className={s.client}>Blaze Pizza</td><td className={s.dur}>10 yrs</td><td className={s.what}>National restaurant program. Built and ran the social layer during Blaze&rsquo;s rise to one of the fastest-growing chains in U.S. history.</td></tr>
              <tr><td className={s.client}>Mezzacorona</td><td className={s.dur}>10 yrs</td><td className={s.what}>Italian wine portfolio. ~1M followers added across the portfolio over a decade-long partnership.</td></tr>
              <tr><td className={s.client}>Wine &amp; Spirits Brands</td><td className={s.dur}>{FACTS.wineSpiritsBrands}+</td><td className={s.what}>Across producers, distributors, and importers. The home vertical since 2008.</td></tr>
            </tbody>
          </table>

          <div className={s.voices}>
            {VOICES.map((v) => (
              <Link key={v.name} href={v.href} className={s.voice}>
                <h3>{v.head}</h3>
                <p>{v.sub}</p>
                <div className={s.who}>
                  <Image src={v.img} alt="" width={44} height={44} />
                  <div><strong>{v.name}</strong>{v.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FRACTIONAL CMO */}
      <section className={s.sec} id="fractional-cmo">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <h2 className={s.big}>Fractional CMO</h2>
            <p>
              Senior marketing leadership for owner-operators doing $1M to $20M. We run the function and own the number, backed by{' '}
              {FACTS.brandsManaged}+ brands.
            </p>
          </div>
          <div className={s.cmoGrid}>
            <div>
              <ul className={s.menu}>
                {CMO_MENU.map((m, i) => (
                  <li key={i}><span>{m.when}</span>{m.what}</li>
                ))}
              </ul>
              <div className={s.price}>
                <div>
                  <b>From $4,000/mo</b>
                  <small>Month to month, 30 days notice. Projects priced separately.</small>
                </div>
                <Link className={s.btn} href="/fractional-cmo">See how it works</Link>
              </div>
            </div>
            <div>
              <Link className={s.case} href="/blog/we-made-their-ads-worse">
                <b>We made their ads worse. Store revenue went up 156%.</b>
                <p>A DTC apparel brand was underwater on every ad dollar. We fixed the revenue system instead of the ad account. Six weeks, same budget.</p>
                <u>Read the case study</u>
              </Link>
              <Link className={s.case} href="/blog/landmark-contracting-website-rebuild-fractional-cmo">
                <b>One lead in ten years. Four in the first two weeks.</b>
                <p>A general contractor&rsquo;s decade-old site was the actual bottleneck, not ad spend or content volume. We rebuilt the site as the first move, and the results showed up in two weeks.</p>
                <u>Read the case study</u>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className={`${s.sec} ${s.warm}`} aria-labelledby="vh">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <h2 className={s.big} id="vh">Deep expertise where it matters.</h2>
            <p>{FACTS.verticals} verticals. Wine and spirits is the deepest, with {FACTS.wineSpiritsBrands} brands.</p>
          </div>
          <div className={s.verts}>
            {VERTICALS.map((v) => (
              <Link key={v.slug} href={`/verticals/${v.slug}`} aria-label={`Explore ${v.name} vertical`}><h3>{v.name}</h3></Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ: rendered from HOME_FAQS, the same array as the FAQPage schema above. */}
      <section className={s.sec}>
        <div className={s.wrap}>
          <div className={s.secHead}>
            <h2 className={s.big}>The questions people ask before the first call.</h2>
            <p>Straight answers on who we are, where we are, what we charge and how we work.</p>
          </div>
          <div className={s.faq}>
            {HOME_FAQS.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE CLOSE */}
      <section className={s.close}>
        <div className={s.wrap}>
          <h2>Ready to work with the team that&rsquo;s done this 222 times?</h2>
          <div className={s.closeRow}>
            <p>Most agency relationships start with a pitch deck. Ours starts with a conversation. No proposals until we know it&rsquo;s a fit.</p>
            <div className={s.closeCtas}>
              <MagneticButton href="/contact" variant="primary" size="large" trackName="Close CTA">
                See how we&rsquo;d approach your brand
              </MagneticButton>
              <MagneticButton href={SITE.calendly} variant="secondary" size="large" trackName="Close CTA - Run the numbers">
                Run the numbers
              </MagneticButton>
            </div>
          </div>
          <p className={s.closeNote}>
            <a href="/audit">Get your free brand audit</a>. Typical response time: same day.
          </p>
        </div>
      </section>
    </div>
  );
}
