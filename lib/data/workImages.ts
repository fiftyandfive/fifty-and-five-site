// Real client work only: campaign photography, content we posted, creator
// posts from programs we ran, and captures of client sites. Nothing generated.
export type WorkImage = {
  src: string;
  w: number;
  h: number;
  alt: string;
  client: string;
  note: string;
  slug?: string;
  pos?: string;
};

const img = (
  file: string,
  w: number,
  h: number,
  client: string,
  note: string,
  alt: string,
  slug?: string,
  pos?: string,
): WorkImage => ({ src: `/images/work/${file}`, w, h, client, note, alt, slug, pos });

export const WORK = {
  lebron: img('lebron-blaze.jpg', 1500, 2250, 'Blaze Pizza', 'LeBron James integration', 'LeBron James carrying Blaze Pizza boxes', 'blaze-pizza', 'center 22%'),
  blazeTwitter: img('blaze-twitter-2021.jpg', 1300, 1447, 'Blaze Pizza', 'Twitter, 2021', 'A run of Blaze Pizza tweets from 2021', 'blaze-pizza', 'center top'),
  kjLifestyle: img('kendall-jackson-breckenridge-lifestyle.jpg', 1400, 1400, 'Kendall-Jackson', 'Breckenridge winter shoot', 'Kendall-Jackson winter shoot in Breckenridge', 'kendall-jackson'),
  kj01: img('kendall-jackson-breckenridge-01.jpg', 4000, 4000, 'Kendall-Jackson', 'Breckenridge winter shoot', 'Kendall-Jackson Breckenridge winter shoot', 'kendall-jackson'),
  kj02: img('kendall-jackson-breckenridge-02.jpg', 4000, 5000, 'Kendall-Jackson', 'Breckenridge winter shoot', 'Kendall-Jackson Breckenridge winter shoot', 'kendall-jackson'),
  lilJon: img('resorts-world-lil-jon.jpg', 1200, 1200, 'Resorts World Bimini', 'Lil Jon concert sweepstakes', 'Resorts World Bimini Lil Jon concert sweepstakes', 'resorts-world', 'center 30%'),
  biminiMarina: img('resorts-world-bimini-marina.jpg', 1600, 800, 'Resorts World Bimini', 'Social content, 2016', 'Aerial view of the Resorts World Bimini marina', 'resorts-world'),
  biminiResort: img('resorts-world-bimini-resort.jpg', 1024, 512, 'Resorts World Bimini', 'Social content, 2017', 'Aerial view of the Hilton at Resorts World Bimini', 'resorts-world'),
  barsha: img('barsha.png', 4928, 3264, 'Barsha', 'LA Times 101 Best Restaurants', 'Barsha plated prawns and wine', 'barsha', '100% center'),
  enterpriseRoad: img('enterprise-road.jpg', 1200, 900, 'Enterprise', 'Social content', 'Enterprise Rent-A-Car open road', 'enterprise-holdings'),
  enterpriseCoastal: img('enterprise-coastal.jpg', 1012, 506, 'Enterprise', 'Social content', 'Enterprise Rent-A-Car coastal overlook', 'enterprise-holdings'),
  mezzaRose: img('mezzacorona-rose.jpg', 1400, 1400, 'Mezzacorona', 'Social content, May 2021', 'Mezzacorona rosé with two glasses on marble', 'mezzacorona'),
  mezzaChardonnay: img('mezzacorona-chardonnay.jpg', 1200, 1500, 'Mezzacorona', 'Chardonnay Day, May 2021', 'Mezzacorona Chardonnay in an ice bucket', 'mezzacorona'),
  mezzaWineDay: img('mezzacorona-wine-day.jpg', 1600, 1068, 'Mezzacorona', 'National Wine Day, May 2021', 'Mezzacorona red wine with a cheese and fruit board', 'mezzacorona'),
  mezzaPinotGrigio: img('mezzacorona-pinot-grigio.jpg', 1000, 800, 'Mezzacorona', 'Social content, May 2021', 'Mezzacorona Pinot Grigio at a picnic with citrus', 'mezzacorona'),
  stemmariPasta: img('stemmari-buca-pasta.jpg', 1200, 1600, 'Stemmari and Buca di Beppo', 'Partnership shoot', 'Stemmari rosé with pasta at Buca di Beppo', 'mezzacorona'),
  stemmariTable: img('stemmari-buca-table.jpg', 1200, 1600, 'Stemmari and Buca di Beppo', 'Partnership shoot', 'Stemmari red wine on a table of Buca di Beppo dishes', 'mezzacorona'),
  striderBrief: img('streetstrider-influencer-brief.jpg', 692, 912, 'StreetStrider', 'Creator program', 'A creator riding a StreetStrider outdoor elliptical', 'streetstrider'),
} satisfies Record<string, WorkImage>;

export type WorkKey = keyof typeof WORK;

// Three-image strips for the text-heavy pages. The first image leads.
export const STRIPS: Record<string, [WorkKey, WorkKey, WorkKey]> = {
  wine: ['mezzaWineDay', 'kj01', 'mezzaRose'],
  wineB: ['stemmariPasta', 'mezzaChardonnay', 'kj02'],
  hospitality: ['biminiMarina', 'lilJon', 'barsha'],
  hospitalityB: ['stemmariTable', 'biminiResort', 'kjLifestyle'],
  franchise: ['lebron', 'blazeTwitter', 'enterpriseRoad'],
  national: ['lebron', 'mezzaRose', 'biminiMarina'],
  nationalB: ['kjLifestyle', 'enterpriseCoastal', 'stemmariPasta'],
  nationalC: ['barsha', 'mezzaChardonnay', 'lilJon'],
  florida: ['biminiMarina', 'lebron', 'mezzaPinotGrigio'],
};

// Creator posts from programs we ran, as they appeared on Instagram.
export const POSTS: Record<string, Array<{ src: string; alt: string }>> = {
  streetstrider: [
    { src: '/images/work/streetstrider-post-1.jpg', alt: 'Instagram post by a fitness creator riding a StreetStrider' },
    { src: '/images/work/streetstrider-post-2.jpg', alt: 'Instagram post with 18,012 likes showing a creator on a StreetStrider' },
  ],
  mezzacorona: [
    { src: '/images/work/mezzacorona-post-1.jpg', alt: 'Instagram creator post for National Pinot Grigio Day featuring Mezzacorona' },
    { src: '/images/work/mezzacorona-post-2.jpg', alt: 'Instagram creator post of Mezzacorona Pinot Grigio with berry cocktails' },
    { src: '/images/work/mezzacorona-post-3.jpg', alt: 'Instagram creator post of Mezzacorona Pinot Grigio at a picnic' },
  ],
};

// Extra real work shown inside a case study, after the key results.
export const GALLERY: Record<string, WorkKey[]> = {
  mezzacorona: ['mezzaRose', 'mezzaChardonnay', 'stemmariPasta'],
  'resorts-world': ['biminiMarina', 'biminiResort'],
  'blaze-pizza': ['blazeTwitter'],
  'kendall-jackson': ['kj01', 'kj02'],
  'enterprise-holdings': ['enterpriseCoastal'],
};

// Client sites as they looked when captured. Shown as context, not as our build.
export const SITE_CAPTURES: Record<string, { domain: string }> = {
  'kendall-jackson': { domain: 'kj.com' },
  'blaze-pizza': { domain: 'blazepizza.com' },
  'resorts-world': { domain: 'rwbimini.com' },
  'enterprise-holdings': { domain: 'enterprise.com' },
  tupperware: { domain: 'tupperware.com' },
  'netgear-arlo': { domain: 'arlo.com' },
  'polynesian-cultural-center': { domain: 'polynesia.com' },
  'selectquote-insurance': { domain: 'selectquote.com' },
  streetstrider: { domain: 'streetstrider.com' },
  'centennial-real-estate': { domain: 'centennialrec.com' },
  microsoft: { domain: 'microsoft.com/education' },
};
export const CAPTURED = 'December 2026';

// Lead image for each case study card on the work index. Real work where we
// have it; otherwise the client's own site.
export const THUMBS: Record<string, { src: string; alt: string; pos?: string; domain?: string }> = {
  'kendall-jackson': { src: '/images/work/kendall-jackson-breckenridge-01.jpg', alt: 'Kendall-Jackson Breckenridge winter shoot' },
  mezzacorona: { src: '/images/work/mezzacorona-wine-day.jpg', alt: 'Mezzacorona red wine with a cheese and fruit board', pos: 'center 60%' },
  'blaze-pizza': { src: '/images/work/lebron-blaze.jpg', alt: 'LeBron James carrying Blaze Pizza boxes', pos: 'center 22%' },
  'enterprise-holdings': { src: '/images/work/enterprise-road.jpg', alt: 'Enterprise Rent-A-Car open road' },
  'resorts-world': { src: '/images/work/resorts-world-bimini-marina.jpg', alt: 'Aerial view of the Resorts World Bimini marina' },
  barsha: { src: '/images/work/barsha.png', alt: 'Barsha plated prawns and wine', pos: '100% center' },
  streetstrider: { src: '/images/work/streetstrider-influencer-brief.jpg', alt: 'A creator riding a StreetStrider outdoor elliptical', pos: 'center 30%' },
  ...Object.fromEntries(
    ['tupperware', 'netgear-arlo', 'polynesian-cultural-center', 'selectquote-insurance', 'centennial-real-estate', 'microsoft'].map((slug) => [
      slug,
      { src: `/images/sites/${slug}.jpg`, alt: `${SITE_CAPTURES[slug].domain} home page, ${CAPTURED}`, pos: 'center top', domain: SITE_CAPTURES[slug].domain },
    ]),
  ),
};
