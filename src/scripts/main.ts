import { track } from './track';

const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `fn` once, the first time `el` is on screen. */
const onSeen = (el: Element, fn: () => void, threshold = 0.35) => {
  const io = new IntersectionObserver((es) => {
    if (es.some((x) => x.isIntersecting)) { io.disconnect(); fn(); }
  }, { threshold });
  io.observe(el);
};

/* ---------- Analytics hooks ---------- */
track('page_view', { path: location.pathname });
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (el) track('click', { target: el.dataset.track! });
});

/* ---------- Product explorer: plain links become tabs ---------- */
const tabs = document.querySelector<HTMLElement>('[data-tabs]');
if (tabs) {
  const list = tabs.querySelector('.list')!;
  const links = $$<HTMLAnchorElement>('a', list);
  const panels = $$('.panel', tabs);
  const show = (id: string, focus = false) => {
    links.forEach((a) => {
      const on = a.hash === `#${id}`;
      a.setAttribute('aria-selected', String(on));
      a.tabIndex = on ? 0 : -1;
      if (!on) return;
      if (focus) a.focus({ preventScroll: true });
      // Keep the chosen tab in view in the sideways strip, without moving the page
      if (list.scrollWidth > list.clientWidth) {
        const x = a.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
        list.scrollTo({ left: x - list.clientWidth / 2 + a.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
      }
    });
    panels.forEach((p) => { p.hidden = p.id !== id; p.classList.toggle('enter', p.id === id); });
  };

  tabs.classList.add('js-tabs');
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Products');
  const upright = matchMedia('(min-width: 821px)');
  const orient = () => list.setAttribute('aria-orientation', upright.matches ? 'vertical' : 'horizontal');
  orient();
  upright.addEventListener('change', orient);

  links.forEach((a, i) => {
    const id = a.hash.slice(1);
    a.parentElement!.setAttribute('role', 'presentation');
    a.setAttribute('role', 'tab');
    a.setAttribute('aria-controls', id);
    a.addEventListener('click', (e) => { e.preventDefault(); show(id); track('product', { product: id }); });
    a.addEventListener('keydown', (e) => {
      const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? links.length - 1 : step ? (i + step + links.length) % links.length : -1;
      if (to >= 0) { e.preventDefault(); show(links[to].hash.slice(1), true); }
      if (e.key === ' ') { e.preventDefault(); show(id); }
    });
  });
  panels.forEach((p) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', `tab-${p.id}`); });

  const fromHash = () => {
    if (!panels.some((p) => `#${p.id}` === location.hash)) return;
    show(location.hash.slice(1));
    tabs.scrollIntoView();
  };
  show(panels[0].id);
  fromHash();
  addEventListener('hashchange', fromHash);

  // Links elsewhere on the page that open a product
  $$<HTMLAnchorElement>('[data-product]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    show(a.dataset.product!);
    tabs.scrollIntoView();
    track('product', { product: a.dataset.product! });
  }));
}

/* ---------- Scroll reveals: only ever hides what is still below the fold ---------- */
if (!calm) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.remove('wait'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el); }
  });
}

/* ---------- Counters: run once to the stated figure, then stop ---------- */
if (!calm) $$('[data-count]').forEach((el) => onSeen(el, () => {
  const end = Number(el.dataset.count), t0 = performance.now(), nf = new Intl.NumberFormat('en-US');
  el.style.cssText = `display:inline-block;min-width:${el.offsetWidth}px;text-align:right`;
  const tick = (t: number) => {
    const p = Math.min(1, Math.max(0, (t - t0) / 1300));
    el.textContent = nf.format(Math.round(end * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}));

/* ---------- Lab plan: rooms and text light up together ---------- */
$$('[data-plan]').forEach((plan) => {
  const pick = (id?: string) => {
    $$('path[data-room]', plan).forEach((r) => r.classList.toggle('on', r.getAttribute('data-room') === id));
    $$('button[data-room]', plan).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.room === id)));
  };
  $$<SVGElement | HTMLElement>('[data-room]', plan).forEach((el) =>
    ['click', 'pointerenter', 'focus'].forEach((ev) => el.addEventListener(ev, () => pick(el.dataset.room))));
  pick('voice');
});

/* ---------- Scripted chat demo ---------- */
$$('[data-chat]').forEach((chat) => {
  if (calm) return;
  const msgs = $$('.screen li', chat), scenes = $$('[data-scene]', chat);
  const replay = chat.querySelector<HTMLButtonElement>('[data-replay]')!;
  let timer = 0;
  const light = (id?: string) => scenes.forEach((s) => s.classList.toggle('dim', !!id && s.dataset.scene !== id));
  const play = () => {
    clearTimeout(timer);
    chat.classList.add('play');
    msgs.forEach((m) => m.classList.add('off'));
    let i = 0;
    const next = () => {
      if (i >= msgs.length) { timer = window.setTimeout(() => light(), 1800); return; }
      const m = msgs[i++];
      m.classList.remove('off');
      light(m.dataset.s);
      timer = window.setTimeout(next, m.classList.contains('voice') ? 1900 : 1250);
    };
    timer = window.setTimeout(next, 300);
  };
  replay.hidden = false;
  replay.addEventListener('click', () => { play(); track('demo_replay'); });
  onSeen(chat.querySelector('.screen')!, play, 0.4);
});

/* ---------- Growth loop: steps through until someone takes over ---------- */
$$('[data-loop]').forEach((loop) => {
  const btns = $$<HTMLButtonElement>('[data-step]', loop), nodes = $$('[data-node]', loop);
  let at = 0, timer = 0, taken = false;
  const go = (n: number) => {
    at = n;
    btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
    nodes.forEach((g, i) => g.classList.toggle('on', i === n));
  };
  btns.forEach((b, i) => ['click', 'focus', 'pointerenter'].forEach((ev) =>
    b.addEventListener(ev, () => { clearInterval(timer); taken = true; go(i); })));
  if (!calm) onSeen(loop, () => { if (!taken) timer = window.setInterval(() => go((at + 1) % btns.length), 2200); });
});

/* ---------- Revenue filter ---------- */
$$('[data-filter]').forEach((bar) => {
  bar.hidden = false;
  const cards = $$('.grid li[data-g]', bar.parentElement!), btns = $$('button', bar);
  btns.forEach((b) => b.addEventListener('click', () => {
    const g = b.dataset.g;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => {
      const hit = g === 'all' || c.dataset.g === g;
      c.classList.toggle('off', !hit);
      c.classList.toggle('on', hit && g !== 'all');
    });
  }));
});

/* ---------- Mobile menu closes after a tap ---------- */
$$<HTMLDetailsElement>('.menu').forEach((m) => {
  m.addEventListener('click', (e) => { if ((e.target as Element).closest('nav a')) m.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') m.open = false; });
});

/* ---------- Support form ---------- */
const form = document.querySelector<HTMLFormElement>('[data-form]');
if (form) {
  const status = form.querySelector<HTMLElement>('.status')!;
  const btn = form.querySelector<HTMLButtonElement>('button')!;

  $$('[data-support]').forEach((a) => a.addEventListener('click', () => {
    const r = form.querySelector<HTMLInputElement>(`[name=support][value="${a.dataset.support}"]`);
    if (r) r.checked = true;
    if ('deck' in a.dataset) form.querySelector<HTMLInputElement>('[name=deck]')!.checked = true;
  }));

  const say = (text: string, bad = false) => { status.classList.toggle('bad', bad); status.textContent = text; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn.disabled) return;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    say('');
    let fix = ''; // something the visitor can correct
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(30000),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !out.ok) {
        if (res.status === 400 || res.status === 429) fix = out.error ?? '';
        throw new Error(`contact ${res.status}`);
      }
      form.reset();
      say('Sent. Thank you. We will reply to the email address you gave us.');
      track('form_submit', { support: data.support, deck: data.deck ?? 'no' });
    } catch {
      // Nothing typed is ever lost: the same message opens in the visitor's own email app.
      say(fix || 'That did not send. Your message is still here. ', true);
      if (!fix) {
        const body = `${data.message}\n\n${data.deck ? 'Please send me the deck.\n\n' : ''}${data.name}\n${data.organisation}\n${data.email}`;
        const a = document.createElement('a');
        a.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(`Supporting Nicle: ${data.support}`)}&body=${encodeURIComponent(body)}`;
        a.textContent = 'Send it from your email app instead.';
        status.append(a);
      }
      track('form_error');
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}
