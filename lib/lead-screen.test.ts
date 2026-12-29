import { test } from 'node:test';
import assert from 'node:assert/strict';
import { screenLead, isFreeMailDomain, isLinkSpamName, greetingName, SCREEN_THRESHOLD } from './lead-screen';

// Fixtures are modeled on real contact form submissions (Sep to Dec 2026).
// Names, emails, domains and brands are made up. This repo is public: never
// paste a real submission in here. Gmail fixtures use underscores, which Gmail
// does not allow in a username, so they can never be a real person's address.

const REAL_LEADS = {
  familyEstateOnGmail: {
    name: 'Claire Test',
    email: 'claire_test_fixture@gmail.com',
    company: 'Sample Estate',
    message:
      "Hi, we're planning 2027 for our family wine estate and want support with social media, content, Meta ads and influencer campaigns for the US market. Could you send an initial proposal with services and pricing?",
  },
  tradeGroupSession: {
    name: 'Jordan Test',
    email: 'jordan@sampletradegroup.test',
    company: 'Sample Trade Group',
    message:
      "I run programming for a regional trade group. We'd like to host a session for our members on social media and consumer trends. Would this be of interest to your team?",
  },
  oneLineAsk: {
    name: 'Pat Rivera',
    email: 'pat@examplesaas.test',
    company: 'Example SaaS',
    message: 'Fractional CMO',
  },
  onBehalfOfBrand: {
    name: 'Sam Ortiz',
    email: 'sortiz@exampleholdings.test',
    company: '',
    message:
      'I am reaching out on behalf of a restaurant technology platform, as we are currently exploring potential agency partners in the Orlando area.\n\nWe are looking for a team with strong experience across digital marketing, technology and the restaurant/hospitality space.',
  },
  adClientMessyBM: {
    name: 'Nora Client',
    email: 'nora@examplebistro.test',
    company: 'Example Bistro',
    message:
      "Our Facebook Business Manager is a mess and our old agency still has us under their MCC. Happy to give you read-only access to our Google Analytics so you can take a look.",
  },
  creditUnion: {
    name: 'Ben Client',
    email: 'ben@examplecu.test',
    company: 'Example Credit Union',
    message: 'We are launching a small business line of credit and want a social campaign to promote our working capital loans.',
  },
  brandNicknameDiffers: {
    name: 'Tony Client',
    email: 'tony@samplebakes.test',
    company: 'Sample Bakes Co',
    message: "Hi, we're Sample Bakeshop, a family bakery with two locations, and we need help with Instagram.",
  },
  gmailNoCompany: {
    name: 'Mia Client',
    email: 'mia_test_fixture@gmail.com',
    company: '',
    message: "Hi! We're Blue Example, a family restaurant downtown. Looking for social help.",
  },
  readyToGo: {
    name: 'Eli Client',
    email: 'eli@exampleco.test',
    company: 'Example Co',
    message: 'Budget approved and we are Ready. Let\'s go.',
  },
  outsourceQuote: {
    name: 'Ana Client',
    email: 'ana@examplefitness.test',
    company: 'Example Fitness',
    message: 'We want to outsource our social media. Can you send an estimated cost for 3 months?',
  },
  prFirmForClient: {
    name: 'Liz Client',
    email: 'liz@examplepr.test',
    company: 'Example PR',
    message: 'Our client, a Napa winery, needs a social agency for 2027. Would you be interested in a call?',
  },
  restaurantLookingForAgencies: {
    name: 'Raj Client',
    email: 'raj@examplegrill.test',
    company: 'Example Grill',
    message: "We're looking for agencies in Orlando and would love to work with your agency on our relaunch.",
  },
  nonprofitSawAudit: {
    name: 'Kim Client',
    email: 'kim@examplefoundation.test',
    company: 'Example Foundation',
    message: 'Saw your free audit offer. Would you be open to doing one for our nonprofit?',
  },
  birthYearGmail: {
    name: 'Rob Client',
    email: 'rob_1984_fixture@gmail.com',
    company: 'Rob Plumbing',
    message: 'Thinking about whether to outsource our marketing. Can we talk?',
  },
  wineryBonus: {
    name: 'Ava Test',
    email: 'ava@sampleridgecellars.test',
    company: 'Sample Ridge Cellars',
    message: "We're a family winery. Would you be open to a retainer plus a performance bonus tied to wine club signups?",
  },
  museumMca: {
    name: 'Lena Test',
    email: 'lena@samplemuseum.test',
    company: 'MCA Sample City',
    message: 'The MCA is relaunching its membership program and we need social content and paid support.',
  },
  bankMerchantCash: {
    name: 'Tom Test',
    email: 'tom@samplecommunitybank.test',
    company: 'Sample Community Bank',
    message: 'We are rolling out a business line of credit and a merchant cash management product. Need a 90 day social campaign.',
  },
  nonprofitRfp: {
    name: 'Grace Test',
    email: 'grace@samplefoodbank.test',
    company: 'Sample Food Bank',
    message: 'We have an RFP for social media services due January 15. Who would I send it to?',
  },
  brandPartners: {
    name: 'Omar Test',
    email: 'omar@sampleskincare.test',
    company: 'Sample Skincare',
    message: "We're a clean skincare brand looking for agencies to partner with on our 2027 retail launch.",
  },
  whiteLabelMaker: {
    name: 'Sue Test',
    email: 'sue@samplenutrition.test',
    company: 'Sample Nutrition',
    message: 'We manufacture white-label supplements and are launching our own DTC line. Need help with Meta ads and influencers.',
  },
  saasStartupNewDomain: {
    name: 'Dev Test',
    email: 'dev@trysampleapp.test',
    company: 'Sample App',
    message: 'We just launched. Plans start at $19 a month and we need a social launch plan.',
    domainAgeDays: 25,
  },
  startupSoftWords: {
    name: 'Ari Test',
    email: 'ari@samplelaunch.test',
    company: 'Sample Launch',
    message: "We're pre-launch and need lead generation and organic social. Would you be open to a quick call?",
    domainAgeDays: 20,
  },
  restaurantGroupConcept: {
    name: 'Marco Test',
    email: 'marco@samplehospitality.test',
    company: 'Sample Hospitality Group',
    message: "Hi, we're Taco Muestra, a fast casual concept with 4 locations. Would you be interested in taking over our Instagram?",
  },
  shortLinks: {
    name: 'Gus Test',
    email: 'gus@samplegrill.test',
    company: 'Sample Grill',
    message: "Here's our listing: https://g.page/r/sample123 and https://wa.me/15550000000. Would you be interested in managing our social?",
  },
  secondBrandDomain: {
    name: 'Bea Test',
    email: 'bea@samplebean.test',
    company: 'Sample Bean',
    message: "Our online shop is https://samplebeancoffee.test and we'd love help with social. Would you be open to a call?",
  },
  messyBmAskForResults: {
    name: 'Nia Test',
    email: 'nia@sampleboutique.test',
    company: 'Sample Boutique',
    message: 'Our Business Manager is a mess. Can you show results you got for your clients? Would you be open to an audit?',
  },
  creditUnionMentionsAdEmail: {
    name: 'Uma Test',
    email: 'uma@samplecu.test',
    company: 'Sample Credit Union',
    message: "I'm writing from my personal phone, not the email address associated with our Meta account. We need a new agency.",
  },
  signedClientOnboarding: {
    name: 'Hal Test',
    email: 'hal@sampleacademy.test',
    company: 'Sample Academy',
    message: 'Signed the proposal. What Google Ads email should I invite? Please send the access invitation details.',
  },
};

const FAKE_OR_PITCH = {
  candleFakeBrand: {
    name: 'Erin Fake',
    email: 'erin@candle-example.test',
    company: 'candle-example',
    message:
      "Could you take on three seasonal campaigns for us: Christmas, then Valentine's Day and Mother's Day?\n\nWe're looking for one paid media partner for all three, with a fixed fee per campaign, a performance bonus and media budgets that grow with results.\n\nEach campaign is reviewed against a scorecard we agree upfront.\n\nI'd be happy to share our two-page overview.",
  },
  bigBrandLookalikeTemplate: {
    name: 'Riley Fake',
    email: 'marketing.lead@samplebootsus.test',
    company: 'sampleboots',
    message:
      "Hello,\nI’m contacting you from Sample Boots about a potential performance marketing and paid media partnership.\nIf this aligns with your capabilities, please reply to the email address provided in this form. We can then share the partnership overview. No formal proposal is required at this stage.",
  },
  metaAccessOffer: {
    name: 'Morgan Fake',
    email: 'morgan@jewelexample.test',
    company: 'Jewel Example',
    message:
      "We're currently selecting an experienced Meta Ads partner. We evaluate potential partners using a Data-First approach. We'd prefer to provide Read-Only access to our live Meta Ads account through Meta Business Manager (BM) first.\nhttps://jewelexample.test/\nPlease reply with the business email address associated with your Meta Business Manager (BM).",
  },
  lookalikeDomainGoogleAds: {
    name: 'Casey Fake',
    email: 'casey@examplebike.test',
    company: 'Example Bikes',
    message:
      "We're looking for a Google Ads agency to help grow our online sales.\nTake a look at our store: https://www.examplebikes.test/\nCould you share the email address your team uses for Google Ads? I'd be happy to arrange an invitation through our MCC with read-only access.",
  },
  middlemanQuote: {
    name: 'Lee Fake',
    email: 'lee@brokerexample.test',
    company: 'Broker Example',
    message:
      'Our client, https://builderexample.test, needs help with SEO, site speed, and mobile performance. Is this a fit for your team? Please send an estimated cost, timeline, and a similar project example.',
  },
  agencyBuyer: {
    name: 'Avery Fake',
    email: 'avery@exitexample.test',
    company: 'Exit Example Advisors',
    message:
      "We specialize in helping founder-owned businesses maximize their exit.\n\nPE firms acquired 140+ marketing agencies last year alone, and recurring-revenue agency multiples are the highest we've seen in a decade. Most founders don't realize how much their client base is actually worth.",
  },
  financingEmptyForm: {
    name: 'Blake Fake',
    email: 'blake_fixture48213@gmail.com',
    company: 'Buyout MCA',
    message: '',
  },
  seoContentPitch: {
    name: 'Rowan Fake',
    email: 'hey@contentexample.test',
    company: 'Content Example',
    message: 'Does Fifty & Five handle ongoing blog or SEO content for your clients? I have an idea that might fit. Who would I send it to?',
  },
  freelancer: {
    name: 'Quinn Fake',
    email: 'hello@quinnexample.test',
    company: '',
    message:
      "I'm now freelancing for marketing agencies.\n\nWould you mind if I sent over my portfolio for you to keep on file in case you’re looking to expand your team?",
  },
  whiteLabelAds: {
    name: 'Kai Fake',
    email: 'kai@kaiexample.test',
    company: 'kaiexample.test',
    message:
      "I manage Google Ads campaigns and build websites, and I work with agencies as a behind-the-scenes partner.\n\nYou send me the work, I handle it, and you deliver it to your client under your agency's name.",
  },
  dataVendor: {
    name: 'Skyler Fake',
    email: 'skyler@dataexample.test',
    company: 'Data Example',
    message: 'We help PR software companies connect with verified decision-makers.\n\nI’d be happy to share a tailored sample.\n\nWould you be interested?',
  },
  magazine: {
    name: 'Reese Fake',
    email: 'editor@magexample.test',
    company: 'Mag Example',
    message:
      'We would be delighted to explore a collaboration with your agency. We currently have only 3 partnership slots available for this season: cover-story interviews for your clients.',
  },
  leadResale: {
    name: 'Drew Fake',
    email: 'drew@leadexample.test',
    company: 'Lead Example',
    message:
      "I'm looking for a few local agencies to partner with going into the new year. Under your own brand, that's an extra $800 to $1,000 a month per client.",
  },
  saasTool: {
    name: 'Jamie Fake',
    email: 'admin1234@toolexample.test',
    company: 'Tool Example',
    message: 'Our system monitors your chosen websites.\n\n* Plans start at just $20/month.\n* Try it free for 7 days.',
  },
  vaAgency: {
    name: 'Taylor Fake',
    email: 'taylor@vaexample.test',
    company: 'VA Example',
    message:
      'We offer trained human Virtual Assistants that handle marketing, admin, social media, lead generation.\n\nOpen for discussion?',
  },
  funnelSite: {
    name: 'Funnel Example',
    email: 'funnel_fixture@gmail.com',
    company: 'Funnel Example',
    message:
      "You might be looking for inspiration for the campaigns you run for clients.\nThis site has funnel ideas for your clients.\nI thought you'd find this valuable.",
  },
  proxyVendor: {
    name: 'Alex Fake',
    email: 'alex@proxyexample.test',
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
    email: 'dana@knitexample.test',
    company: 'Knit Example',
    message:
      'Hello, we are SAMPLEMARK, an Australian-designed brand specializing in handcrafted accessories. We are looking for a marketing agency to support our digital growth. Could we discuss a potential collaboration?',
  },
};

test('a message naming a brand the form does not adds weight but never flags without a hard tell', () => {
  const alone = screenLead(WRONG_BRAND.wrongBrand);
  assert.equal(alone.score, 2, alone.reasons.join('; '));
  assert.ok(alone.reasons.some((x) => x.includes('SAMPLEMARK')));
  const withNewDomain = screenLead({ ...WRONG_BRAND.wrongBrand, domainAgeDays: 20 });
  assert.equal(withNewDomain.score, 3);
  assert.equal(withNewDomain.flagged, false);
  const withTemplate = screenLead({
    ...WRONG_BRAND.wrongBrand,
    message: WRONG_BRAND.wrongBrand.message + ' We can share the partnership overview. No formal proposal is required. Each campaign gets a scorecard.',
  });
  assert.equal(withTemplate.flagged, true);
  const capitalized = screenLead({ ...WRONG_BRAND.wrongBrand, message: WRONG_BRAND.wrongBrand.message.replace('we are', 'We are') });
  assert.ok(capitalized.reasons.some((x) => x.includes('SAMPLEMARK')));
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

test('soft signals never flag on their own, however many', () => {
  const r = screenLead({
    name: 'X',
    email: 'x@new-brand.test',
    company: 'X',
    message: 'Our client wants to outsource lead generation. Would you be open to it? Send your estimated cost for your clients.',
    domainAgeDays: 10,
  });
  assert.ok(r.score >= SCREEN_THRESHOLD, `score ${r.score}`);
  assert.equal(r.flagged, false);
});

test('a client can use two template words, three lines are the template', () => {
  const two = screenLead({
    name: 'X',
    email: 'x@samplewinery.test',
    company: 'Sample Winery',
    message: "We'd like a fixed fee per campaign plus a performance bonus tied to wine club signups.",
  });
  assert.equal(two.flagged, false, two.reasons.join('; '));
  const three = screenLead({
    name: 'X',
    email: 'x@new-brand.test',
    company: 'X',
    message: 'We can share the partnership overview. No formal proposal is required at this stage. Reply to the email address provided.',
  });
  assert.equal(three.flagged, true);
});

test('credit union mentioning merchant cash advances is not a broker', () => {
  const r = screenLead({
    name: 'X',
    email: 'x@samplecu.test',
    company: 'Sample Credit Union',
    message: 'Our new small business loan is an alternative to the merchant cash advance. We need a campaign.',
  });
  assert.equal(r.flagged, false, r.reasons.join('; '));
});

test('asking for the email linked to OUR ad accounts is the takeover play, reworded', () => {
  const r = screenLead({
    name: 'X',
    email: 'x@sampleshop.test',
    company: 'Sample Shop',
    message: 'Before we start, what is the agency email linked to your Google Ads manager account?',
  });
  assert.equal(r.flagged, true, r.reasons.join('; '));
});

test('free mail detection', () => {
  assert.equal(isFreeMailDomain('a@Gmail.com'), true);
  assert.equal(isFreeMailDomain('a@example.com'), false);
});

test('only a name that opens with a full link is dropped', () => {
  for (const n of ['https://short.test/abc123', '>> http://short.test/a', 'HTTPS://SHORT.TEST']) {
    assert.equal(isLinkSpamName(n), true, n);
  }
  for (const n of ['Claire Test', 'D.Test/Owner', 'Claire Test, B.Sc/MBA', 'Claire Test https://samplewinery.test', 'www.sample.test', 'short.test/abc']) {
    assert.equal(isLinkSpamName(n), false, n);
  }
});

test('a name that only looks like a link is marked, never dropped', () => {
  const base = { email: 'x@samplewinery.test', company: 'Sample Winery', message: 'We need help with social.' };
  for (const name of ['www.sample.test', 'Claire Test https://samplewinery.test', 'short.test/abc']) {
    assert.equal(screenLead({ ...base, name }).flagged, true, name);
  }
  for (const name of ['Claire Test', 'J.P. Test', "Siobhán O'Test", 'Dr. Test Jr.', 'Ana/Luis Test', 'María José', 'Sample & Co.', 'samplewinery.test', '山田太郎']) {
    assert.equal(screenLead({ ...base, name }).flagged, false, name);
  }
});

test('the auto-reply greeting never repeats a web address', () => {
  assert.equal(greetingName('Claire Test'), 'Claire');
  assert.equal(greetingName("O'Test Pat"), "O'Test");
  assert.equal(greetingName('J.P. Test'), 'J.P.');
  assert.equal(greetingName('Dr. Test'), 'Dr.');
  assert.equal(greetingName('Jose\u0301 Test'), 'Jose\u0301');
  for (const n of ['sample.test Win', 'https://short.test/abc', 'sample.भारत', 'sample.\u034Fcom', 'www.sample.test', '']) {
    assert.equal(greetingName(n), 'there', n);
  }
});
