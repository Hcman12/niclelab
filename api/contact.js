/**
 * Vercel function at /api/contact. Everything else on nicle.tech is a static file.
 *
 * Email goes out through Resend. Settings live in Vercel > Project > Environment Variables:
 *   RESEND_API_KEY  required
 *   MAIL_TO         optional, comma-separated inboxes
 *   MAIL_FROM       optional, its domain must be verified in Resend
 *
 * Until the key is set this answers 503 and the page offers the visitor a ready-written
 * email instead, so a message is never reported as sent when it was not.
 */

const support = {
  investment: 'Investment', grant: 'Grant', credits: 'Cloud or GPU credits',
  partnership: 'Partnership', mentorship: 'Mentorship', other: 'Something else',
};

const line = (v, max) => (typeof v === 'string' ? v.replace(/[\x00-\x1f\x7f]+/g, ' ').trim().slice(0, max) : '');

/**
 * Five messages a minute from one address. Each running copy of the function counts
 * for itself, so this only slows a burst. Add a Vercel Firewall rule for a hard limit.
 */
const seen = new Map();
const tooMany = (ip) => {
  const now = Date.now();
  for (const [k, times] of seen) if (now - times.at(-1) > 60_000) seen.delete(k);
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 5) return true;
  seen.set(ip, [...recent, now]);
  return false;
};

/** @param {Request} req */
export async function POST(req) {
  const to = (process.env.MAIL_TO || 'mrhc@nicerapp.cloud').split(',').map((s) => s.trim()).filter(Boolean);
  const from = process.env.MAIL_FROM || 'Nicle website <website@nicle.tech>';

  const isJson = (req.headers.get('content-type') ?? '').includes('application/json');
  const reply = (status, body) => {
    if (isJson) return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
    // Plain form post, for browsers without JavaScript
    if (body.ok) return new Response(null, { status: 303, headers: { Location: '/thanks/' } });
    return new Response(
      `${body.error}\n\nPlease email us at ${to[0]}. Use your browser's back button to recover your message.`,
      { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } },
    );
  };

  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (origin) {
    let from = '';
    try { from = new URL(origin).host; } catch { /* "null" or malformed */ }
    if (from !== host) return reply(403, { ok: false, error: 'This form only works on nicle.tech.' });
  }
  if (Number(req.headers.get('content-length') ?? 0) > 40_000) return reply(413, { ok: false, error: 'That message is too long.' });

  let raw;
  try {
    raw = isJson ? await req.json() : Object.fromEntries(await req.formData());
    if (!raw || typeof raw !== 'object') throw new Error('empty');
  } catch {
    return reply(400, { ok: false, error: 'We could not read that message. Please try again.' });
  }

  // Hidden field that only bots fill in. Answer as if it worked so they move on.
  if (line(raw.website, 100)) return reply(200, { ok: true });

  const name = line(raw.name, 120), org = line(raw.organisation, 160), email = line(raw.email, 200);
  const message = typeof raw.message === 'string' ? raw.message.trim().slice(0, 4000) : '';
  const type = support[line(raw.support, 20)] ?? 'Not specified';
  if (!name || !message) return reply(400, { ok: false, error: 'Please add your name and a message.' });
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return reply(400, { ok: false, error: 'Please check your email address so we can reply.' });

  const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (tooMany(ip)) return reply(429, { ok: false, error: 'You have sent several messages in a row. Please wait a minute and try again.' });

  if (!process.env.RESEND_API_KEY) {
    console.error('contact: RESEND_API_KEY is not set');
    return reply(503, { ok: false, error: 'The form is not available right now.' });
  }

  const deck = raw.deck === 'yes';
  try {
    const res = await fetch(process.env.RESEND_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `${type}: ${name}${org ? `, ${org}` : ''}${deck ? ' (wants the deck)' : ''}`,
        text: `Name: ${name}\nOrganisation: ${org || 'Not given'}\nEmail: ${email}\nType of support: ${type}\nWants the deck: ${deck ? 'Yes' : 'No'}\n\n${message}\n\nSent from the support form on nicle.tech. Reply to this email to answer ${name}.`,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  } catch (err) {
    console.error('contact: send failed', err instanceof Error ? err.message : err);
    return reply(502, { ok: false, error: 'The form is not available right now.' });
  }
  return reply(200, { ok: true });
}
