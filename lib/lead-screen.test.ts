import { test } from 'node:test';
import assert from 'node:assert/strict';
import { screenLead, isFreeMailDomain, SCREEN_THRESHOLD } from './lead-screen';

// Fixtures are modeled on real contact form submissions (Sep to Dec 2026).
// Names, emails, domains and brands are made up. This repo is public: never
// paste a real submission in here.

const REAL_LEADS = {
  wineBrandOnGmail: {
    name: 'Claire Dumont',
    email: 'claire.dumont@gmail.com',
    company: 'Domaine Exemple',
    message:
      "Hi,\n\nWe’re exploring agency partnerships for our Rhône Valley wine brand for 2027.\n\nWe’re looking for support with social media management, content creation, community management, Meta advertising and influencer campaigns, primarily targeting the US and UK markets.\n\nWe’d love to learn more about your wine industry experience and receive an initial proposal outlining your services and pricing.",
  },
  tradeAssociation: {
    name: 'Jordan Hale',
    email: 'jordan@examplewinealliance.org',
    company: 'Example Wine Alliance',
    message:
      "Hi Fifty & Five team,\n\nI'm reaching out from the Example Wine Alliance, where I serve as Executive Director. We're refreshing our educational programming.\n\nWe're interested in hosting a session on what's actually moving the needle in DTC and how social media and consumer behaviour are evolving.\n\nWould this be of interest to your team? I'd love to connect.",
  },
  oneLineAsk: {
    name: 'Pat Rivera',
    email: 'pat@examplesaas.com',
    company: 'Example SaaS',
    message: 'Fractional CMO',
  },
  onBehalfOfBrand: {
    name: 'Sam Ortiz',
    email: 'sortiz@exampleholdings.com',
    company: '',
    message:
      'I am reaching out on behalf of a restaurant technology platform, as we are currently exploring potential agency partners in the Orlando area.\n\nWe are looking for a team with strong experience across digital marketing, technology and the restaurant/hospitality space.',
  },
  adClientMessyBM: {
    name: 'Nora Client',
    email: 'nora@examplebistro.com',
    company: 'Example Bistro',
    message:
      "Our Facebook Business Manager is a mess and our old agency still has us under their MCC. Happy to give you read-only access to our Google Analytics so you can take a look.",
  },
  creditUnion: {
    name: 'Ben Client',
    email: 'ben@examplecu.org',
    company: 'Example Credit Union',
    message: 'We are launching a small business line of credit and want a social campaign to promote our working capital loans.',
  },
  brandNicknameDiffers: {
    name: 'Tony Client',
    email: 'tony@exampleproduce.com',
    company: 'Sample Bros',
    message: "Hi, we're Sample Brothers, a produce grower in the valley, and we need help with Instagram.",
  },
  gmailNoCompany: {
    name: 'Mia Client',
    email: 'mia.client@gmail.com',
    company: '',
    message: "Hi! We're Blue Example, a family restaurant downtown. Looking for social help.",
  },
  readyToGo: {
    name: 'Eli Client',
    email: 'eli@exampleco.com',
    company: 'Example Co',
    message: 'Budget approved and we are Ready. Let\'s go.',
  },
  outsourceQuote: {
    name: 'Ana Client',
    email: 'ana@examplefitness.com',
    company: 'Example Fitness',
    message: 'We want to outsource our social media. Can you send an estimated cost for 3 months?',
  },
  prFirmForClient: {
    name: 'Liz Client',
    email: 'liz@examplepr.com',
    company: 'Example PR',
    message: 'Our client, a Napa winery, needs a social agency for 2027. Would you be interested in a call?',
  },
  restaurantLookingForAgencies: {
    name: 'Raj Client',
    email: 'raj@examplegrill.com',
    company: 'Example Grill',
    message: "We're looking for agencies in Orlando and would love to work with your agency on our relaunch.",
  },
  nonprofitSawAudit: {
    name: 'Kim Client',
    email: 'kim@examplefoundation.org',
    company: 'Example Foundation',
    message: 'Saw your free audit offer. Would you be open to doing one for our nonprofit?',
  },
  birthYearGmail: {
    name: 'Rob Client',
    email: 'rob1984@gmail.com',
    company: 'Rob Plumbing',
    message: 'Thinking about whether to outsource our marketing. Can we talk?',
  },
};

const FAKE_OR_PITCH = {
  candleFakeBrand: {
    name: 'Erin Fake',
    email: 'erin@candle-example.com',
    company: 'candle-example',
    message:
      "Could you take on three seasonal campaigns for us: Christmas, then Valentine's Day and Mother's Day?\n\nWe're looking for one paid media partner for all three, with a fixed fee per campaign, a performance bonus and media budgets that grow with results.\n\nEach campaign is reviewed against a scorecard we agree upfront.\n\nI'd be happy to share our two-page overview.",
  },
  bigBrandLookalikeTemplate: {
    name: 'Riley Fake',
    email: 'marketing.lead@famousbootsus.com',
    company: 'famousboots',
    message:
      "Hello,\nI’m contacting you from Famous Boots about a potential performance marketing and paid media partnership.\nIf this aligns with your capabilities, please reply to the email address provided in this form. We can then share the partnership overview. No formal proposal is required at this stage.",
  },
  metaAccessOffer: {
    name: 'Morgan Fake',
    email: 'morgan@jewelexample.com',
    company: 'Jewel Example',
    message:
      "We're currently selecting an experienced Meta Ads partner. We evaluate potential partners using a Data-First approach. We'd prefer to provide Read-Only access to our live Meta Ads account through Meta Business Manager (BM) first.\nhttps://jewelexample.com/\nPlease reply with the business email address associated with your Meta Business Manager (BM).",
  },
  lookalikeDomainGoogleAds: {
    name: 'Casey Fake',
    email: 'casey@examplebike.com',
    company: 'Example Bikes',
    message:
      "We're looking for a Google Ads agency to help grow our online sales.\nTake a look at our store: https://www.examplebikes.com/\nCould you share the email address your team uses for Google Ads? I'd be happy to arrange an invitation through our MCC with read-only access.",
  },
  middlemanQuote: {
    name: 'Lee Fake',
    email: 'lee@brokerexample.com',
    company: 'Broker Example',
    message:
      'Our client, https://builderexample.com, needs help with SEO, site speed, and mobile performance. Is this a fit for your team? Please send an estimated cost, timeline, and a similar project example.',
  },
  agencyBuyer: {
    name: 'Avery Fake',
    email: 'avery@exitexample.com',
    company: 'Exit Example Advisors',
    message:
      "We specialize in helping founder-owned businesses maximize their exit.\n\nPE firms acquired 140+ marketing agencies last year alone, and recurring-revenue agency multiples are the highest we've seen in a decade. Most founders don't realize how much their client base is actually worth.",
  },
  financingEmptyForm: {
    name: 'Blake Fake',
    email: 'blake.fake48213@gmail.com',
    company: 'Buyout MCA',
    message: '',
  },
  seoContentPitch: {
    name: 'Rowan Fake',
    email: 'hey@contentexample.io',
    company: 'Content Example',
    message: 'Does Fifty & Five handle ongoing blog or SEO content for your clients? I have an idea that might fit. Who would I send it to?',
  },
  freelancer: {
    name: 'Quinn Fake',
    email: 'hello@quinnexample.ai',
    company: '',
    message:
      "I'm now freelancing for marketing agencies.\n\nWould you mind if I sent over my portfolio for you to keep on file in case you’re looking to expand your team?",
  },
  whiteLabelAds: {
    name: 'Kai Fake',
    email: 'kai@kaiexample.com',
    company: 'kaiexample.com',
    message:
      "I manage Google Ads campaigns and build websites, and I work with agencies as a behind-the-scenes partner.\n\nYou send me the work, I handle it, and you deliver it to your client under your agency's name.",
  },
  dataVendor: {
    name: 'Skyler Fake',
    email: 'skyler@dataexample.com',
    company: 'Data Example',
    message: 'We help PR software companies connect with verified decision-makers.\n\nI’d be happy to share a tailored sample.\n\nWould you be interested?',
  },
  magazine: {
    name: 'Reese Fake',
    email: 'editor@magexample.online',
    company: 'Mag Example',
    message:
      'We would be delighted to explore a collaboration with your agency. We currently have only 3 partnership slots available for this season: cover-story interviews for your clients.',
  },
  leadResale: {
    name: 'Drew Fake',
    email: 'drew@leadexample.com',
    company: 'Lead Example',
    message:
      "I'm looking for a few local agencies to partner with going into the new year. Under your own brand, that's an extra $800 to $1,000 a month per client.",
  },
  saasTool: {
    name: 'Jamie Fake',
    email: 'admin1234@toolexample.com',
    company: 'Tool Example',
    message: 'Our system monitors your chosen websites.\n\n* Plans start at just $20/month.\n* Try it free for 7 days.',
  },
  vaAgency: {
    name: 'Taylor Fake',
    email: 'taylor@vaexample.com',
    company: 'VA Example',
    message:
      'We offer trained human Virtual Assistants that handle marketing, admin, social media, lead generation.\n\nOpen for discussion?',
  },
  funnelSite: {
    name: 'Funnel Example',
    email: 'funnelexample@gmail.com',
    company: 'Funnel Example',
    message:
      "You might be looking for inspiration for the campaigns you run for clients.\nThis site has funnel ideas for your clients.\nI thought you'd find this valuable.",
  },
  proxyVendor: {
    name: 'Alex Fake',
    email: 'alex@proxyexample.com',
    company: 'Proxy Example',
    message: 'We provide residential proxies for public search data by location. Does your team collect ranking data directly?',
  },
};

for (const [label, lead] of Object.entries(REAL_LEADS)) {
  test(`real lead passes: ${label}`, () => {
    const r = screenLead(lead);
    assert.equal(r.flagged, false, `${label} scored ${r.score}: ${r.reasons.join('; ')}`);
  });
}

for (const [label, lead] of Object.entries(FAKE_OR_PITCH)) {
  test(`fake or pitch is screened: ${label}`, () => {
    const r = screenLead(lead);
    assert.equal(r.flagged, true, `${label} scored only ${r.score}: ${r.reasons.join('; ')}`);
    assert.ok(r.reasons.length > 0);
  });
}

const WRONG_BRAND = {
  wrongBrand: {
    name: 'Dana Fake',
    email: 'dana@knitexample.us',
    company: 'Knit Example',
    message:
      'Hello, we are ZORVANA, an Australian-designed brand specializing in handcrafted accessories. We are looking for a marketing agency to support our digital growth. Could we discuss a potential collaboration?',
  },
};

test('a message naming a brand the form does not adds weight but needs a second signal', () => {
  const alone = screenLead(WRONG_BRAND.wrongBrand);
  assert.equal(alone.score, 2, alone.reasons.join('; '));
  assert.ok(alone.reasons.some((x) => x.includes('ZORVANA')));
  assert.equal(screenLead({ ...WRONG_BRAND.wrongBrand, domainAgeDays: 20 }).flagged, true);
  const capitalized = screenLead({ ...WRONG_BRAND.wrongBrand, message: WRONG_BRAND.wrongBrand.message.replace('we are', 'We are') });
  assert.ok(capitalized.reasons.some((x) => x.includes('ZORVANA')));
});

test('a long hostile message is screened fast (no regex blowup)', () => {
  const inputs = ['we are ' + 'A'.repeat(4993), 'We are ' + 'Ab '.repeat(1600), 'https://' + 'a.'.repeat(2400) + 'com', 'x'.repeat(5000)];
  for (const message of inputs) {
    const t = performance.now();
    screenLead({ name: 'x', email: 'x@example.com', company: 'X', message });
    assert.ok(performance.now() - t < 200, `took ${performance.now() - t} ms`);
  }
});

test('reasons name the phrases that matched', () => {
  const r = screenLead({ name: 'x', email: 'x@example.com', company: 'X', message: 'Would you be open to it? We help your clients.' });
  assert.ok(r.reasons.some((x) => x.toLowerCase().includes('"would you be open"') && x.includes('"your clients"')), r.reasons.join('; '));
});

test('a brand new domain adds weight but never flags a real lead on its own', () => {
  const r = screenLead({ ...REAL_LEADS.oneLineAsk, domainAgeDays: 20 });
  assert.ok(r.score < SCREEN_THRESHOLD);
  assert.ok(r.reasons.some((x) => x.includes('registered 20 days ago')));
});

test('a new domain plus a fake template line is enough, a new domain plus an empty form is not', () => {
  const template = screenLead({
    name: 'Famous Editor',
    email: 'editor@famous-magazine-example.com',
    company: 'Famous Magazine',
    message: 'We can then share the partnership overview.',
    domainAgeDays: 30,
  });
  assert.equal(template.flagged, true);
  const empty = screenLead({ name: 'X', email: 'x@new-brand.com', company: 'X', message: '', domainAgeDays: 30 });
  assert.equal(empty.score, 2);
  assert.equal(empty.flagged, false);
});

test('free mail detection', () => {
  assert.equal(isFreeMailDomain('a@Gmail.com'), true);
  assert.equal(isFreeMailDomain('a@example.com'), false);
});
