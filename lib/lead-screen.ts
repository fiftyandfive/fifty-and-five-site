/**
 * Lead screening for the contact form.
 *
 * Fake "brand" leads and vendor pitches arrive through the same form as real
 * clients. This scores each submission on signals seen in real spam we have
 * received, so suspect ones can be marked "[Screened]" instead of landing as a
 * new opportunity. Nothing is dropped: a flagged lead is still delivered.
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

const FREE_MAIL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'ymail.com', 'hotmail.com', 'outlook.com',
  'live.com', 'msn.com', 'aol.com', 'icloud.com', 'me.com', 'mac.com', 'proton.me',
  'protonmail.com', 'gmx.com', 'gmx.de', 'mail.com', 'zoho.com', 'yandex.com', 'hotmail.co.uk',
  'yahoo.co.uk', 'outlook.fr', 'hotmail.fr', 'web.de',
]);

/** Asking for our ad account login or offering "read-only access": the account-takeover play. */
const AD_ACCESS_PATTERNS: RegExp[] = [
  /read[- ]only access/i,
  /\bbusiness manager\b/i,
  /\bMCC\b/,
  /google ads (email|e-mail|address)/i,
  /email address (associated with|you use for|your team uses for)/i,
  /(reporting|viewing)[- ]only access/i,
  /access invitation/i,
];

/** Lines lifted from the fake brand templates we keep receiving. */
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

/** Someone selling to us rather than buying from us. */
const PITCH_PATTERNS: RegExp[] = [
  /\bwe (offer|provide|specialize in helping|help (agencies|brands like|businesses like|pr))/i,
  /\bvirtual assistants?\b/i,
  /\bVAs\b/,
  /white[- ]label/i,
  /\bfor (marketing )?agencies\b/i,
  /agenc(y|ies) like yours/i,
  /\bfreelanc/i,
  /\bmy portfolio\b/i,
  /\boutsourc/i,
  /lead generation/i,
  /\bbacklinks?\b/i,
  /guest post/i,
  /free (homepage|audit|website|mockup|redesign)/i,
  /\b(M&A|maximi[sz]e (their|your) exit|acquired \d+\+? .*agencies)\b/i,
  /\bwho would i send it to\b/i,
  /i have an idea that might fit/i,
  /\bour client\b/i,
  /send (an|your)? ?estimated cost/i,
  /\b(work|partner) with (local )?agencies\b/i,
  /\bagencies to partner with\b/i,
  /under your (own )?(agency'?s? )?(name|brand)/i,
  /\bwith your agency\b/i,
  /partnership slots?/i,
  /\byour clients\b/i,
  /\bwould you be (interested|open)\b/i,
  /plans start at/i,
  /try it free|free trial/i,
  /\b(residential )?proxies\b/i,
  /\b(multiples|your client base)\b/i,
  /you might be looking for|i thought you'?d find this/i,
];

/** Business financing brokers (merchant cash advance and the like). */
const FINANCING_PATTERN = /\b(MCA|merchant cash|working capital|business funding|line of credit)\b/i;

function domainOf(email: string): string {
  return (email.split('@')[1] || '').trim().toLowerCase();
}

function alnum(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/** Registrable-ish base of a host: "www.shop.example.co.uk" -> "example". */
function baseLabel(host: string): string {
  const parts = host.toLowerCase().replace(/^www\./, '').split('.').filter(Boolean);
  if (parts.length <= 1) return parts[0] || '';
  const twoLevelTld = /^(co|com|org|net|ac|gov)$/.test(parts[parts.length - 2]) && parts[parts.length - 1].length === 2;
  return parts[parts.length - (twoLevelTld ? 3 : 2)] || '';
}

function linkedHosts(message: string): string[] {
  const hosts: string[] = [];
  const re = /https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(message))) hosts.push(m[1].toLowerCase());
  return hosts;
}

/** "Hello, we are ZORVANA, an Australian brand" -> "ZORVANA". Only a capitalized name counts. */
function selfNamedBrand(message: string): string | null {
  const m = message.match(/\bwe(?: are|'re|’re)\s+((?:[A-Z][A-Za-z0-9&'’-]*\s?){1,3})(?=[,.]|\s+an?\s)/);
  return m ? m[1].trim() : null;
}

function countMatches(patterns: RegExp[], text: string): number {
  return patterns.reduce((n, p) => n + (p.test(text) ? 1 : 0), 0);
}

export function screenLead(input: ScreenInput): ScreenResult {
  const reasons: string[] = [];
  let score = 0;
  const add = (points: number, reason: string) => {
    score += points;
    reasons.push(reason);
  };

  const message = input.message || '';
  const domain = domainOf(input.email);
  const isFreeMail = FREE_MAIL_DOMAINS.has(domain);

  if (countMatches(AD_ACCESS_PATTERNS, message) > 0) {
    add(3, 'Offers or asks for ad account access (the account takeover play)');
  }

  const template = countMatches(FAKE_BRAND_TEMPLATE_PATTERNS, message);
  if (template > 0) {
    add(Math.min(template * 2, 4), `Uses ${template} line${template > 1 ? 's' : ''} from known fake brand templates`);
  }

  const pitch = countMatches(PITCH_PATTERNS, message);
  if (pitch > 0) {
    add(Math.min(pitch * 2, 3), 'Reads like a sales pitch to us, not a client inquiry');
  }

  if (FINANCING_PATTERN.test(`${input.company} ${message}`)) {
    add(3, 'Looks like a business financing pitch');
  }

  if (!isFreeMail && domain) {
    const emailBase = baseLabel(domain);
    const mismatched = linkedHosts(message).find((h) => {
      const b = baseLabel(h);
      return b && b !== emailBase && !h.includes('linkedin.') && (b.includes(emailBase) || emailBase.includes(b));
    });
    if (mismatched) add(2, `Email domain ${domain} is a near miss of the site it links (${mismatched})`);
  }

  const brand = selfNamedBrand(message);
  if (brand) {
    const key = alnum(brand);
    const known = alnum(`${input.company} ${domain} ${input.name}`);
    if (key.length >= 3 && !known.includes(key)) {
      add(3, `Message says it is "${brand}" but the form says ${input.company || domain}`);
    }
  }

  if (typeof input.domainAgeDays === 'number' && input.domainAgeDays < 180) {
    add(2, `Email domain was registered ${input.domainAgeDays} days ago`);
  }

  if (!message.trim()) add(1, 'No message');
  if (isFreeMail && /\d{4,}/.test(input.email.split('@')[0] || '')) {
    add(1, 'Free email address with a long number in it');
  }

  return { score, flagged: score >= SCREEN_THRESHOLD, reasons };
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
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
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
