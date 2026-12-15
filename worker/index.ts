/**
 * Serves /api/contact. Everything else on nicle.tech is a static file.
 *
 * Email goes out through Resend. Set the key with `wrangler secret put RESEND_API_KEY`.
 * Until then the endpoint answers 503 and the page offers the visitor a ready-written
 * email instead, so a message is never reported as sent when it was not.
 */
interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  RESEND_API_KEY?: string;
  RESEND_URL?: string;
  MAIL_FROM: string;
  /** Comma-separated list of inboxes. */
  MAIL_TO: string;
}

const support: Record<string, string> = {
  investment: 'Investment', grant: 'Grant', credits: 'Cloud or GPU credits',
  partnership: 'Partnership', mentorship: 'Mentorship', other: 'Something else',
};

const line = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\x00-\x1f\x7f]+/g, ' ').trim().slice(0, max) : '');

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname !== '/api/contact') return env.ASSETS.fetch(req);

    const isJson = (req.headers.get('content-type') ?? '').includes('application/json');
    const reply = (status: number, body: { ok: boolean; error?: string }) => {
      if (isJson) return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
      // Plain form post, for browsers without JavaScript
      if (body.ok) return Response.redirect(new URL('/thanks/', url).href, 303);
      return new Response(`${body.error}\n\nPlease email us at ${env.MAIL_TO.split(',')[0]}. Use your browser's back button to recover your message.`, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    };

    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
    const origin = req.headers.get('origin');
    if (origin && origin !== url.origin) return reply(403, { ok: false, error: 'This form only works on nicle.tech.' });
    if (Number(req.headers.get('content-length') ?? 0) > 40_000) return reply(413, { ok: false, error: 'That message is too long.' });

    let raw: Record<string, unknown>;
    try {
      raw = isJson ? await req.json() : Object.fromEntries(await req.formData());
      if (!raw || typeof raw !== 'object') throw 0;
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

    if (env.LIMIT && !(await env.LIMIT.limit({ key: req.headers.get('cf-connecting-ip') ?? 'local' })).success)
      return reply(429, { ok: false, error: 'You have sent several messages in a row. Please wait a minute and try again.' });

    if (!env.RESEND_API_KEY) {
      console.error('contact: RESEND_API_KEY is not set');
      return reply(503, { ok: false, error: 'The form is not available right now.' });
    }

    const deck = raw.deck === 'yes';
    try {
      const res = await fetch(env.RESEND_URL ?? 'https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.MAIL_FROM,
          to: env.MAIL_TO.split(',').map((s) => s.trim()).filter(Boolean),
          reply_to: email,
          subject: `${type}: ${name}${org ? `, ${org}` : ''}${deck ? ' (wants the deck)' : ''}`,
          text: `Name: ${name}\nOrganisation: ${org || 'Not given'}\nEmail: ${email}\nType of support: ${type}\nWants the deck: ${deck ? 'Yes' : 'No'}\n\n${message}\n\nSent from the support form on nicle.tech. Reply to this email to answer ${name}.`,
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    } catch (err) {
      console.error('contact: send failed', err instanceof Error ? err.message : err);
      return reply(502, { ok: false, error: 'The form is not available right now.' });
    }
    return reply(200, { ok: true });
  },
};
