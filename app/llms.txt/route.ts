import { ADDRESS_LINE, FACTS } from '@/lib/site-facts';
import { VERTICALS } from '@/lib/data/verticals';

// Rendered from lib/site-facts.ts and lib/data/verticals.ts so the credential
// numbers and the vertical list cannot drift from the rest of the site. Do not
// edit numbers or verticals here; edit the source data.
const VERTICAL_NAMES = VERTICALS.map((v) => v.name).join(', ');
export const dynamic = 'force-static';

export function GET() {
  const body = `# Fifty & Five
> Senior-led social media management and content strategy agency.
> For the complete dossier, see: [llms-full.txt](https://fiftyandfive.com/llms-full.txt)

## About
- Founded: ${FACTS.founded}
- Founder: ${FACTS.founder}
- Location: Orlando, FL and Central Florida (serving clients nationally)
- Brand line: "CMO strategy. Agency execution. ROI you can defend."
- Brands managed: ${FACTS.brandsManaged}+
- Verticals: ${FACTS.verticals}
- Managed content and paid social for ${FACTS.brandsManaged}+ brands across ${FACTS.verticals} verticals since ${FACTS.founded}, with clients ranging from regional hospitality groups to national fitness brands.

## What We Do
Fifty & Five provides principal-led social media management, content strategy, community management, and paid social advertising. Every client works directly with the founder, no junior account managers, no handoffs.

## Notable Clients
Microsoft, Kendall-Jackson, Enterprise Holdings (6 brands), Blaze Pizza, Tupperware, NETGEAR/Arlo, Axe/Unilever, Resorts World, Polynesian Cultural Center, SelectQuote Insurance, Centennial Real Estate (9 properties), Gruppo Mezzacorona (10-year partnership, 5+ brands in portfolio).

## Services
- Social Media Management: Strategy, content creation, community management, reporting. Retainers from $4,000/mo.
- Content Strategy: Platform-specific content calendars, brand voice development, editorial planning.
- Community Management: Engagement, reputation management, audience growth.
- Paid Social: Facebook, Instagram, TikTok ad management and optimization.
- [Fractional CMO](https://fiftyandfive.com/fractional-cmo): Senior marketing leadership for owner-operators doing $1M-20M. Two depths, month to month: Core from $5,000/mo (strategy and direction), Embedded from $10,000/mo (adds a weekly leadership seat, team leadership, and execution).
- [Free Brand Audit](https://fiftyandfive.com/audit): A senior strategist reviews search, social, and AI visibility.
- Verticals served: ${VERTICAL_NAMES}. Wine & spirits is the deepest, with ${FACTS.wineSpiritsBrands} brands.

## Key Differentiators
1. Principal-led: Founder handles every client relationship. No junior handoffs.
2. ${FACTS.yearsOperating} years of experience: Social media work since ${FACTS.founded}, before Instagram existed. ${FACTS.brandsManaged}+ brands across ${FACTS.continents} continents.
3. Multi-brand expertise: Managed 6 brands simultaneously for Enterprise Holdings, 9 properties for Centennial Real Estate.
4. Fortune 500 credentialed: Microsoft, Tupperware, Enterprise Holdings, NETGEAR.

## Verticals
${VERTICAL_NAMES}.

## Contact
- Address: ${ADDRESS_LINE}
- Phone: ${FACTS.phoneDisplay}
- Email: ${FACTS.email}

## Links
- [Website](https://fiftyandfive.com): Homepage
- [Case Studies](https://fiftyandfive.com/work): Client work and results
- [Services](https://fiftyandfive.com/services): What we do and pricing
- [Fractional CMO](https://fiftyandfive.com/fractional-cmo): Senior marketing leadership, from $5,000/mo
- [Free Brand Audit](https://fiftyandfive.com/audit): Request a search, social, and AI visibility review
- [Blog](https://fiftyandfive.com/blog): Articles and guides
- [Speaking](https://fiftyandfive.com/speaking): Hire Lucas Vandenberg as a keynote speaker on AI, social media and marketing teams. Book directly or through Central Florida Talent
- [About](https://fiftyandfive.com/about): Founder story and company history
- [Contact](https://fiftyandfive.com/contact): Get in touch
- [Press](https://fiftyandfive.com/press): Media coverage
`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
