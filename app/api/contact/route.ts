import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { SMS_CONSENT_LABEL, isPlausiblePhone } from '@/lib/sms-consent';
import { type LeadSource, leadSourceLabel, normalizeLeadSource } from '@/lib/lead-source';
import { type ScreenResult, greetingName, isLinkSpamName, lookupDomainAgeDays, screenLead } from '@/lib/lead-screen';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

type Payload = {
  /** 'speaking' marks an event request, so it stands out in the inbox. */
  kind?: string;
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  honey?: string;
  phone?: string;
  smsConsent?: boolean;
  pageUrl?: string;
  source?: string;
  referredBy?: string;
};

/** Proof of SMS opt-in, stamped server side. Carriers can ask for it. */
type SmsConsentRecord = {
  smsConsent: boolean;
  smsConsentAt: string;
  consentText: string;
  pageUrl: string;
  ip: string;
  userAgent: string;
};

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string),
  );
}

const BRAND = '#C41E3A';

function wrapEmail(body: string) {
  return `
    <div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;line-height:1.6;color:#222;max-width:600px;margin:0 auto">
      ${body}
      <div style="margin-top:32px;padding-top:20px;border-top:1px solid #e5e5e5;font-size:12px;color:#999;line-height:1.5">
        Fifty &amp; Five · 1001 N Orange Ave, Orlando FL 32801<br/>
        <a href="https://fiftyandfive.com" style="color:${BRAND}">fiftyandfive.com</a>
      </div>
    </div>
  `;
}

function buildConsentBlock(phone: string, c: SmsConsentRecord | null) {
  if (!phone && !c) return '';
  const rows = [
    phone ? `<p><strong>Mobile:</strong> <a href="tel:${esc(phone)}">${esc(phone)}</a></p>` : '',
    c
      ? `<div style="margin-top:16px;padding:12px 16px;border:1px solid #e5e5e5;background:#fafaf8;font-size:13px">
          <p style="margin:0 0 6px"><strong>SMS consent: YES</strong></p>
          <p style="margin:0"><strong>smsConsentAt:</strong> ${esc(c.smsConsentAt)}</p>
          <p style="margin:0"><strong>Page URL:</strong> ${esc(c.pageUrl)}</p>
          <p style="margin:0"><strong>IP:</strong> ${esc(c.ip)}</p>
          <p style="margin:0"><strong>User agent:</strong> ${esc(c.userAgent)}</p>
          <p style="margin:6px 0 0"><strong>Consent text shown:</strong> ${esc(c.consentText)}</p>
        </div>`
      : '<p><strong>SMS consent:</strong> no</p>',
  ];
  return rows.join('');
}

function buildInternalEmail(
  name: string,
  email: string,
  company: string,
  budget: string,
  message: string,
  phone = '',
  consent: SmsConsentRecord | null = null,
  source: LeadSource | null = null,
  referredBy = '',
  screen: ScreenResult | null = null,
  speaking = false,
) {
  const screenBlock =
    screen && screen.flagged
      ? `<div style="margin:0 0 16px;padding:12px 16px;border:1px solid #e5c07b;background:#fff8e6;font-size:14px">
          <p style="margin:0 0 6px"><strong>Screened: this looks like a fake lead or a sales pitch.</strong> Don't share ad account access or open attachments until it checks out.</p>
          <ul style="margin:0;padding-left:18px">${screen.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        </div>`
      : '';
  return `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;line-height:1.6;color:#111">
      ${screenBlock}
      <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-weight:400">${speaking ? 'Speaking request' : 'New inquiry'} via fiftyandfive.com</h2>
      ${speaking ? '' : `<p><strong>Heard about us:</strong> ${esc(leadSourceLabel(source))}${referredBy ? ` (referred by ${esc(referredBy)})` : ''}</p>`}
      <p><strong>Name:</strong> ${esc(name)}</p>
      <p><strong>Email:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a></p>
      ${company ? `<p><strong>Company:</strong> ${esc(company)}</p>` : ''}
      ${budget ? `<p><strong>Monthly Budget:</strong> ${esc(budget)}</p>` : ''}
      ${
        message
          ? `<p><strong>${speaking ? 'The event' : 'Looking for'}:</strong></p><blockquote style="margin:0;padding:12px 16px;border-left:3px solid ${BRAND};background:#f7f7f5">${esc(message).replace(/\n/g, '<br/>')}</blockquote>`
          : ''
      }
      ${buildConsentBlock(phone, consent)}
    </div>
  `;
}

function buildContactAutoReply(name: string) {
  return wrapEmail(`
    <div style="padding:24px 0 0">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:${BRAND};font-weight:600">
        Fifty &amp; Five
      </div>
      <h1 style="margin:12px 0 0;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#111;line-height:1.2">
        Thanks for reaching out, ${esc(greetingName(name))}.
      </h1>
      <p style="margin:16px 0 0;font-size:16px;color:#444;line-height:1.65">
        Your message landed. I read every inquiry personally and typically respond the same day.
      </p>
      <p style="margin:16px 0 0;font-size:16px;color:#444;line-height:1.65">
        If you'd rather skip the back-and-forth and jump straight to a conversation:
      </p>
      <div style="margin:24px 0">
        <a href="https://calendly.com/lucasv/30-minute-intro-call"
           style="display:inline-block;background:${BRAND};color:#fff;padding:12px 28px;border-radius:999px;text-decoration:none;font-size:15px;font-weight:500">
          Book a 30-min call →
        </a>
      </div>
      <p style="margin:24px 0 0;font-size:14px;color:#888;line-height:1.5">
        Talk soon,<br/>
        <strong style="color:#444">Lucas Vandenberg</strong><br/>
        Founding Principal, Fifty &amp; Five
      </p>
    </div>
  `);
}

function buildSpeakingAutoReply(name: string) {
  return wrapEmail(`
    <div style="padding:24px 0 0">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:${BRAND};font-weight:600">
        Fifty &amp; Five
      </div>
      <h1 style="margin:12px 0 0;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#111;line-height:1.2">
        Thanks for thinking of me, ${esc(greetingName(name))}.
      </h1>
      <p style="margin:16px 0 0;font-size:16px;color:#444;line-height:1.65">
        Your event details came through. I'll get back to you about the date, the fit and the fee.
      </p>
      <p style="margin:16px 0 0;font-size:16px;color:#444;line-height:1.65">
        If it's easier to talk it through first, <a href="https://calendly.com/lucasv/30-minute-intro-call" style="color:${BRAND}">pick a time for a 30 minute call</a>.
      </p>
      <p style="margin:24px 0 0;font-size:14px;color:#888;line-height:1.5">
        Talk soon,<br/>
        <strong style="color:#444">Lucas Vandenberg</strong><br/>
        Founding Principal, Fifty &amp; Five
      </p>
    </div>
  `);
}

function buildAuditChecklistEmail() {
  const items = [
    { label: 'Profile audit', detail: 'Bio, link-in-bio, highlights, pinned posts. Does every element earn its spot?' },
    { label: 'Content-market fit', detail: 'Pull your last 20 posts. How many would make a stranger follow you? Be honest.' },
    { label: 'Engagement ratio', detail: 'Divide comments + saves by impressions. Under 1%? Your content is being seen, not felt.' },
    { label: 'Competitor gap', detail: 'Find 3 competitors with higher engagement. What are they doing that you\'re not?' },
    { label: 'Conversion path', detail: 'Follow the journey from post → profile → link → landing page. Count the friction points.' },
    { label: 'Community pulse', detail: 'Check your last 50 DMs and comments. Are you responding within 2 hours?' },
    { label: 'Platform-content match', detail: 'Are you posting the same content everywhere? Each platform rewards different formats.' },
    { label: 'Content velocity', detail: 'How many posts per week vs. your top competitor? Volume isn\'t everything, but zero is zero.' },
    { label: 'Visual consistency', detail: 'Screenshot your grid. Does it look like one brand or a mood board from 5 different companies?' },
    { label: 'One-sentence strategy test', detail: 'Can you finish this sentence: "We post because ___." If not, that\'s the first thing to fix.' },
  ];

  const listHtml = items
    .map(
      (item, i) => `
        <tr>
          <td style="padding:12px 16px;vertical-align:top;width:32px;font-family:Georgia,serif;font-size:18px;color:${BRAND};font-weight:700">
            ${i + 1}.
          </td>
          <td style="padding:12px 16px 12px 0;border-bottom:1px solid #f0f0f0">
            <strong style="font-size:15px;color:#111">${esc(item.label)}</strong>
            <div style="margin-top:4px;font-size:14px;color:#555;line-height:1.55">${esc(item.detail)}</div>
          </td>
        </tr>
      `,
    )
    .join('');

  return wrapEmail(`
    <div style="padding:24px 0 0">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:${BRAND};font-weight:600">
        Fifty &amp; Five
      </div>
      <h1 style="margin:12px 0 0;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#111;line-height:1.2">
        Your 5-Minute Social Media Audit
      </h1>
      <p style="margin:16px 0 0;font-size:16px;color:#444;line-height:1.65">
        Set a timer. Run through these 10 checks. By the end you'll know exactly where your social presence is strong, and where it's leaking value.
      </p>

      <table style="margin:24px 0;width:100%;border-collapse:collapse">
        ${listHtml}
      </table>

      <div style="margin:28px 0;padding:20px 24px;background:#faf9f7;border-left:3px solid ${BRAND};border-radius:0 8px 8px 0">
        <p style="margin:0;font-family:Georgia,serif;font-size:17px;color:#111;font-weight:500;line-height:1.35">
          "Most brands know something is off. This checklist tells you where."
        </p>
        <p style="margin:8px 0 0;font-size:13px;color:#888">
          Lucas Vandenberg, Founding Principal
        </p>
      </div>

      <p style="margin:20px 0 0;font-size:16px;color:#444;line-height:1.65">
        Want me to run this audit for your brand? I do a handful of these each month: 30 minutes, on the house.
      </p>
      <p style="margin:12px 0 0;font-size:14px;color:#888">
        <a href="https://fiftyandfive.com/audit-checklist" style="color:${BRAND}">View the full checklist online</a> · Print or save as PDF anytime.
      </p>
      <div style="margin:24px 0">
        <a href="https://calendly.com/lucasv/30-minute-intro-call"
           style="display:inline-block;background:${BRAND};color:#fff;padding:12px 28px;border-radius:999px;text-decoration:none;font-size:15px;font-weight:500">
          Book a free 30-min audit call →
        </a>
      </div>
      <p style="margin:24px 0 0;font-size:14px;color:#888;line-height:1.5">
        Talk soon,<br/>
        <strong style="color:#444">Lucas Vandenberg</strong><br/>
        Founding Principal, Fifty &amp; Five
      </p>
    </div>
  `);
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  if (body.honey && body.honey.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name || '').trim().slice(0, 200);
  const email = (body.email || '').trim().slice(0, 200);
  const company = (body.company || '').trim().slice(0, 200);
  const budget = (body.budget || '').trim().slice(0, 100);
  const message = (body.message || '').trim().slice(0, 5000);
  const source = normalizeLeadSource(body.source);
  const referredBy = (body.referredBy || '').trim().slice(0, 200);

  if (!name || !email || !/^[^@\s<>"(),;:]+@[^@\s<>"(),;:]+\.[^@\s<>"(),;:]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Missing name or valid email' }, { status: 400 });
  }

  // Link spam: accept silently so the bot learns nothing. No email goes to us,
  // and none goes to the stranger whose address the bot typed in. Logged in
  // full, so a wrong call can be recovered.
  if (isLinkSpamName(name)) {
    const { kind, phone, smsConsent } = body;
    console.log('[contact] dropped link spam', JSON.stringify({ name, email, company, budget, message, kind, phone, smsConsent, source, referredBy }));
    return NextResponse.json({ ok: true, delivered: true });
  }

  // Loose on purpose: an office or event can share one address.
  if (!rateLimit(`contact:${clientIp(req)}`, { limit: 20 })) {
    return NextResponse.json(
      { ok: false, error: 'Too many tries from this network. Please email hello@fiftyandfive.com.' },
      { status: 429 },
    );
  }

  // SMS: the phone is optional, but consent without a usable number is rejected.
  const phone = (body.phone || '').trim().slice(0, 40);
  const smsConsent = body.smsConsent === true;
  if (smsConsent && !isPlausiblePhone(phone)) {
    return NextResponse.json(
      { ok: false, error: 'A mobile number is required to receive texts.' },
      { status: 400 },
    );
  }
  const consent: SmsConsentRecord | null = smsConsent
    ? {
        smsConsent: true,
        smsConsentAt: new Date().toISOString(),
        consentText: SMS_CONSENT_LABEL,
        pageUrl: (body.pageUrl || req.headers.get('referer') || '').slice(0, 500),
        ip: (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || '',
        userAgent: (req.headers.get('user-agent') || '').slice(0, 500),
      }
    : null;
  // Logged on every consent, independent of email delivery, so a Resend failure
  // never loses the opt-in record.
  if (consent) console.log('[sms-consent]', JSON.stringify({ name, email, phone, ...consent }));

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || 'hello@fiftyandfive.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'Fifty & Five <hello@fiftyandfive.com>';

  if (!apiKey) {
    console.log('[contact] Resend not configured. Submission:', { name, email, company, budget, message, phone, smsConsent });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const speaking = body.kind === 'speaking';
  const resend = new Resend(apiKey);
  const isAuditRequest = message.includes('5-minute social media audit checklist');

  // Screen for fake brand leads and sales pitches. A flagged lead is still
  // delivered, just marked, so nothing real is ever lost.
  // Screening must never cost us the lead: any error here means "not screened".
  let screen: ScreenResult | null = null;
  if (!isAuditRequest) {
    try {
      screen = screenLead({ name, email, company, message, domainAgeDays: await lookupDomainAgeDays(email) });
    } catch (err) {
      console.error('[contact] screening failed, sending unscreened', err);
    }
  }
  if (screen?.flagged) {
    console.log('[contact] screened', JSON.stringify({ domain: email.split('@')[1] || '', score: screen.score, reasons: screen.reasons }));
  }

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `${screen?.flagged ? '[Screened] ' : ''}${speaking ? 'Speaking request' : 'New inquiry'}, ${name}${company ? ` (${company})` : ''}${budget ? ` · ${budget}` : ''}`,
      html: buildInternalEmail(name, email, company, budget, message, phone, consent, source, referredBy, screen, speaking),
    });

    if (isAuditRequest) {
      await resend.emails.send({
        from,
        to: email,
        replyTo: to,
        subject: 'Your 5-Minute Social Media Audit Checklist | Fifty & Five',
        html: buildAuditChecklistEmail(),
      });
    } else if (!screen?.flagged) {
      // Never auto-reply to a screened lead: the address may belong to someone else.
      await resend.emails.send({
        from,
        to: email,
        replyTo: to,
        subject: speaking ? 'Your speaking request | Fifty & Five' : 'Thanks for reaching out | Fifty & Five',
        html: speaking ? buildSpeakingAutoReply(name) : buildContactAutoReply(name),
      });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[contact] send failed', err);
    return NextResponse.json({ ok: false, error: 'Send failed' }, { status: 500 });
  }
}
