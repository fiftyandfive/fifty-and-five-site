// Finds result figures in copy ("400%", "300+", "~1M", "$6.28M", "10x") so they
// can carry the marker highlight. Prices and plain counts are left alone.
export const RESULT_RE = /~?\$?\d[\d,]*(?:\.\d+)?(?:%|×|x(?![a-z])|[kKmMbB]\+?(?![a-zA-Z])|\+)/g;

export function isResult(token: string, after: string): boolean {
  const t = token.replace(/^~/, '');
  if (t.startsWith('$')) return false; // prices and revenue bands are not results
  if (/^\s*\/\s*(mo|month|hr|yr)/.test(after)) return false;
  if (/^[\s-]*person/.test(after)) return false; // headcounts
  const small = /^(\d)\+$/.exec(t);
  if (small && !/^\s*years?/.test(after)) return false; // "5+ brands" is not worth a stroke
  return true;
}

export function splitResults(text: string, limit = 2): Array<{ t: string; hl: boolean }> {
  const out: Array<{ t: string; hl: boolean }> = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(RESULT_RE)) {
    const i = m.index ?? 0;
    if (n >= limit) break;
    if (i > 0 && /[\w$.,]/.test(text[i - 1])) continue; // part of a longer token
    if (!isResult(m[0], text.slice(i + m[0].length, i + m[0].length + 8))) continue;
    if (i > last) out.push({ t: text.slice(last, i), hl: false });
    out.push({ t: m[0], hl: true });
    last = i + m[0].length;
    n += 1;
  }
  if (last < text.length) out.push({ t: text.slice(last), hl: false });
  return out;
}
