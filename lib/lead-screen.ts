/**
 * Lead screening for the contact form.
 *
 * Fake "brand" leads and vendor pitches arrive through the same form as real
 * clients. This scores each submission on signals seen in real spam we have
 * received, so suspect ones can be marked "[Screened]" instead of landing as a
 * new opportunity. Nothing is dropped: a flagged lead is still delivered.
 *
 * Bias: a real lead marked as spam costs far more than a spam lead that slips
 * through, so only a "hard tell" (a phrase a real client would not write)
 * flags. Softer phrases add points but can never flag a lead without one.
 *
 * The scoring is pure (no network) so it can be unit tested. The one network
 * signal, domain age, is looked up separately and passed in.
 */

export type ScreenInput = {
  name: string;
  email: string;
  company: string;
  message: string;
  /** Age of the email's domain in days, or null when unknown or a free mail domain. */
  domainAgeDays?: number | null;
};

export type ScreenResult = {
  score: number;
  flagged: boolean;
  reasons: string[];
};

/** A submission at or above this score is marked [Screened]. */
export const SCREEN_THRESHOLD = 3;

/** Longest message the regexes look at. The form allows 5000 characters. */
const MAX_SCAN = 5000;

const FREE_MAIL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'ymail.com', 'hotmail.com', 'outlook.com',
  'live.com', 'msn.com', 'aol.com', 'icloud.com', 'me.com', 'mac.com', 'proton.me', 'pm.me',
  'protonmail.com', 'gmx.com', 'gmx.de', 'mail.com', 'zoho.com', 'yandex.com', 'hey.com',
  'hotmail.co.uk', 'yahoo.co.uk', 'live.co.uk', 'outlook.co.uk', 'btinternet.com',
  'yahoo.ca', 'yahoo.fr', 'yahoo.es', 'outlook.fr', 'hotmail.fr', 'web.de',
  'comcast.net', 'att.net', 'verizon.net', 'sbcglobal.net', 'bellsouth.net',
]);

/**
 * Asking for the email we use on our ad accounts, so they can "invite" us:
 * the account takeover play. A hard tell.
 */
const AD_ACCESS_ASK_PATTERNS: RegExp[] = [
  /\b(reply with|share|send|provide|what is|what's)\b[^.?]{0,40}email address (associated with|you use for|your team uses for)/i,
  /invitation through (our|my) (MCC|business manager|BM)\b/i,
  /\bemail (address )?(linked|associated) (to|with) your [^.?]{0,30}\b(google ads|meta|ads? manager|business manager|MCC)\b/i,
];

/**
 * Ad account words a real client also uses ("our Business Manager is a mess").
 * Worth one point together, never a flag on their own.
 */
const AD_ACCESS_SOFT_PATTERNS: RegExp[] = [
  /(read|reporting|viewing)[- ]only access/i,
  /\bbusiness manager\b/i,
  /\bMCC\b/,
];

/** Lines lifted from the fake brand templates we keep receiving. 2 points each. */
const FAKE_BRAND_TEMPLATE_PATTERNS: RegExp[] = [
  /partnership overview/i,
  /two[- ]page overview/i,
  /\bscorecard\b/i,
  /fixed fee per campaign/i,
  /performance bonus/i,
  /no formal proposal is required/i,
  /reply to the email address provided/i,
  /data[- ]first approach/i,
  /media budgets? that grow/i,
  /one (paid media|performance) partner/i,
];

/**
 * Someone selling to us, in wording a real client would not use. 3 points
 * each, and one of these (or an ad account ask, a financing pitch, or two
 * template lines) is required before anything is flagged.
 */
const PITCH_HARD_PATTERNS: RegExp[] = [
  /white[- ]label[^.]{0,40}\b(for (marketing )?agencies|your clients|agency partners?)\b/i,
  /under your (own )?(agency'?s? )?(name|brand)/i,
  /i have an idea that might fit/i,
  /maximi[sz]e (their|your) exit/i,
  /acquired \d+\+? [a-z ]{0,30}agencies/i,
  /virtual assistants? (that|who) handle/i,
  /\bresidential proxies\b/i,
  /partnership slots?/i,
  /\bi'?m (now )?freelancing\b/i,
  /\b(send|share)( over)? my portfolio\b/i,
  /\b(a few|several|some) (local |new |more )?agencies to partner with\b/i,
  /i thought you'?d find this/i,
  /similar project example/i,
  /verified decision[- ]makers/i,
];

/** A SaaS sales pitch: a price and a free trial in the same message. */
const SAAS_PITCH = { price: /plans start at/i, trial: /try it free|free trial for \d+ days/i };

/** Pitch phrases a real client also writes. 1 point each, 2 at most. */
const PITCH_SOFT_PATTERNS: RegExp[] = [
  /\bwe (offer|provide) [^.]{0,40}\b(agencies|your team|you)\b/i,
  /white[- ]label/i,
  /plans start at/i,
  /\bwho would i send it to\b/i,
  /\bmy portfolio\b/i,
  /\bagencies to partner with\b/i,
  /verified (contacts|leads|emails)/i,
  /\bvirtual assistants?\b/i,
  /\bVAs\b/,
  /\b(for|with) agencies like yours\b/i,
  /\boutsourc/i,
  /lead generation/i,
  /\bbacklinks?\b/i,
  /guest post/i,
  /free (homepage|website|mockup|redesign)/i,
  /\bour client\b/i,
  /send (an|your)? ?estimated cost/i,
  /\b(work|partner) with (local )?agencies\b/i,
  /\bwith your agency\b/i,
  /\byour clients\b/i,
  /\bwould you be (interested|open)\b/i,
  /try it free|free trial/i,
  /\bproxies\b/i,
  /\b(agency multiples|your client base)\b/i,
  /you might be looking for/i,
];

/**
 * Merchant cash advance brokers. Banks say "line of credit" and "merchant cash
 * management" or "an alternative to a merchant cash advance", and a museum can
 * be "MCA", so only "MCA" as the company with an empty or funding-only message.
 */
const FINANCING_COMPANY = /\bMCA\b/;
const FUNDING_WORDS = /\b(funding|fund|capital|advance|approval)\b/i;

/** Link hosts too short or generic to compare with an email domain. */
const SHORT_LINK_HOSTS = /^(g\.page|goo\.gl|maps\.app\.goo\.gl|wa\.me|bit\.ly|t\.co|linktr\.ee|lnkd\.in|ow\.ly|tinyurl\.com)$/;

function domainOf(email: string): string {
  return (email.split('@')[1] || '').trim().toLowerCase();
}

function alnum(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const TWO_LEVEL_SECOND = /^(co|com|org|net|ac|gov|edu|or|ne|nhs|ltd|plc|gob|govt)$/;

function hostParts(host: string): { parts: string[]; twoLevel: boolean } {
  const parts = host.toLowerCase().replace(/^www\./, '').split('.').filter(Boolean);
  const twoLevel =
    parts.length >= 3 && TWO_LEVEL_SECOND.test(parts[parts.length - 2]) && parts[parts.length - 1].length === 2;
  return { parts, twoLevel };
}

/** Registrable-ish base of a host: "www.shop.example.co.uk" -> "example". */
function baseLabel(host: string): string {
  const { parts, twoLevel } = hostParts(host);
  if (parts.length <= 1) return parts[0] || '';
  return parts[parts.length - (twoLevel ? 3 : 2)] || '';
}

/** Registrable domain: "mail.example.co.uk" -> "example.co.uk". */
function registrableDomain(host: string): string {
  const { parts, twoLevel } = hostParts(host);
  return parts.slice(-(twoLevel ? 3 : 2)).join('.');
}

function linkedHosts(message: string): string[] {
  const hosts: string[] = [];
  const re = /(?:https?:\/\/|\bwww\.)([a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,})/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(message))) hosts.push(m[1].toLowerCase());
  return hosts;
}

/**
 * "Hello, We are SAMPLEMARK, an Australian brand" -> "SAMPLEMARK".
 * Only a capitalized name followed by "a ..." or "an ..." counts. Words are
 * separated by exactly one space, which keeps the regex linear: an earlier
 * version with an optional space could take over a minute on a long input.
 */
function selfNamedBrand(message: string): string | null {
  const m = message
    .slice(0, 1000)
    .match(/\b[Ww]e(?: are|'re|’re) ([A-Z][A-Za-z0-9&'’-]*(?: [A-Z][A-Za-z0-9&'’-]*){0,2}),? an? [A-Za-z]/);
  return m ? m[1] : null;
}

/** True when the brand shares a word (or a 4+ letter start) with what the form says. */
function brandMatchesForm(brand: string, known: string): boolean {
  const knownWords = known.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
  const knownFlat = alnum(known);
  const brandWords = brand.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
  if (brandWords.length === 0) return true;
  return brandWords.some(
    (w) =>
      knownFlat.includes(w) ||
      knownWords.some((k) => k.length >= 4 && w.length >= 4 && (k.startsWith(w.slice(0, 4)) || w.startsWith(k.slice(0, 4)))),
  );
}

function matchedPhrases(patterns: RegExp[], text: string): string[] {
  const out: string[] = [];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) out.push(m[0].trim().slice(0, 60));
  }
  return out;
}

const quoteList = (xs: string[]) => xs.map((x) => `"${x}"`).join(', ');

export function screenLead(input: ScreenInput): ScreenResult {
  const reasons: string[] = [];
  let score = 0;
  // Soft signals add up, but only a hard tell can flag a lead. Without one,
  // a pile of ordinary phrases is just a client who writes like a marketer.
  let hardTell = false;
  const add = (points: number, reason: string, hard = false) => {
    score += points;
    reasons.push(reason);
    if (hard) hardTell = true;
  };

  const message = (input.message || '').slice(0, MAX_SCAN);
  const company = (input.company || '').slice(0, 200);
  const domain = domainOf(input.email);
  const isFreeMail = FREE_MAIL_DOMAINS.has(domain);

  if (LINK_LIKE_NAME.test(input.name || '')) add(3, 'Web address in the name field', true);

  const adAsk = matchedPhrases(AD_ACCESS_ASK_PATTERNS, message);
  if (adAsk.length > 0) {
    add(3, `Asks for the email on our ad accounts (the account takeover play): ${quoteList(adAsk)}`, true);
  } else {
    const adSoft = matchedPhrases(AD_ACCESS_SOFT_PATTERNS, message);
    if (adSoft.length > 0) add(1, `Mentions ad account access: ${quoteList(adSoft)}`);
  }

  const template = matchedPhrases(FAKE_BRAND_TEMPLATE_PATTERNS, message);
  if (template.length > 0) {
    // A client can write "scorecard" and "performance bonus" in one message; three lines is the template.
    add(
      Math.min(template.length * 2, 4),
      `Uses lines from known fake brand templates: ${quoteList(template)}`,
      template.length >= 3,
    );
  }

  const hard = matchedPhrases(PITCH_HARD_PATTERNS, message);
  if (SAAS_PITCH.price.test(message) && SAAS_PITCH.trial.test(message)) hard.push('plans start at … free trial');
  if (hard.length > 0) add(3 * hard.length, `Reads like a pitch to us: ${quoteList(hard)}`, true);

  const soft = matchedPhrases(PITCH_SOFT_PATTERNS, message);
  if (soft.length > 0) add(Math.min(soft.length, 2), `Pitch-like wording: ${quoteList(soft)}`);

  if (
    (FINANCING_COMPANY.test(company) && (!message.trim() || FUNDING_WORDS.test(message)))
  ) {
    add(3, 'Looks like a merchant cash advance pitch', true);
  }

  if (!isFreeMail && domain) {
    const emailBase = baseLabel(domain);
    const mismatched = linkedHosts(message).find((h) => {
      const b = baseLabel(h);
      if (!b || b === emailBase || h.includes('linkedin.') || SHORT_LINK_HOSTS.test(h)) return false;
      if (b.length < 5 || emailBase.length < 5) return false;
      // A near miss (examplebike vs examplebikes), not a second brand domain (samplebean vs samplebeancoffee).
      return (b.includes(emailBase) || emailBase.includes(b)) && Math.abs(b.length - emailBase.length) <= 3;
    });
    if (mismatched) {
      add(2, `Email domain ${domain} is close to, but not the same as, the site it links (${mismatched})`);
    }
  }

  // Only when the form names a company: the field is optional, and a blank
  // one says nothing.
  const brand = company.trim() ? selfNamedBrand(message) : null;
  if (brand && !brandMatchesForm(brand, `${company} ${domain} ${input.name}`)) {
    add(2, `Message says it is "${brand}" but the form says ${company}`);
  }

  if (typeof input.domainAgeDays === 'number' && input.domainAgeDays < 60) {
    add(1, `Email domain was registered ${input.domainAgeDays} days ago`);
  }

  if (!message.trim()) add(1, 'No message');
  if (isFreeMail && /\d{5,}/.test(input.email.split('@')[0] || '')) {
    add(1, 'Free email address with a long number in it');
  }

  return { score, flagged: hardTell && score >= SCREEN_THRESHOLD, reasons };
}

/**
 * A Name field that opens with a full web address. Link spam bots do this so our
 * auto-reply carries their link to strangers from our own domain. Safe to drop.
 */
export function isLinkSpamName(name: string): boolean {
  return /^[^\p{L}\p{N}]*https?:\/\//iu.test(name);
}

/** Looks like a web address but could be a person ("D.Smith/Owner"): mark, never drop. */
const LINK_LIKE_NAME = /https?:\/\/|\bwww\.|[a-z0-9-]\.[a-z]{2,}\/\S/i;

/** First name for the auto-reply greeting, or "there" when it isn't a plain name. */
export function greetingName(name: string): string {
  const first = name.trim().split(/\s+/)[0] || '';
  return /^(?:(?:\p{L}\.){1,4}|[\p{L}\p{M}'’-]{1,25}\.?)$/u.test(first) ? first : 'there';
}

export function isFreeMailDomain(email: string): boolean {
  return FREE_MAIL_DOMAINS.has(domainOf(email));
}

/**
 * Domain age in days from RDAP, or null when it can't be found in time.
 * A failed lookup never blocks or flags a lead.
 */
export async function lookupDomainAgeDays(email: string, timeoutMs = 2500): Promise<number | null> {
  const domain = domainOf(email);
  if (!domain || FREE_MAIL_DOMAINS.has(domain)) return null;
  try {
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(registrableDomain(domain))}`, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: { accept: 'application/rdap+json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { events?: { eventAction?: string; eventDate?: string }[] };
    const reg = data.events?.find((e) => e.eventAction === 'registration')?.eventDate;
    if (!reg) return null;
    const ms = Date.now() - new Date(reg).getTime();
    return Number.isFinite(ms) ? Math.max(0, Math.floor(ms / 86_400_000)) : null;
  } catch {
    return null;
  }
}
