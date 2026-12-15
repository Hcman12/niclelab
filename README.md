# nicle.tech

Nicle's primary investor-facing website. A static Astro page, plus one small Cloudflare Worker that delivers the support form.

## Run it

```
npm install
npm run dev        # edit with live reload (the form needs `npm run preview`)
npm run preview    # build, then run on the real Worker runtime at localhost:8787
npm run deploy     # build and publish to nicle.tech
```

Astro is pinned to 6.4.8 because Astro 7 needs Node 22.23.4 or newer. `npm audit` lists advisories against this version. They concern server-side rendering, the dev server and processing untrusted images. The published site is static files made from our own images, so visitors are not exposed. Move to Astro 7 after updating Node.

## Change the content

Nearly everything is in **`src/data/site.ts`**: product statuses, traction figures, the ask, use of funds, revenue streams, team, FAQ and links. Change it once and it updates everywhere.

These numbers are also written into sentences, so search for them when they change:

| Wording | Where |
| --- | --- |
| "Seven products are live", "Two more are in beta" | `Explorer.astro`, `Lab.astro`, the description in `site.ts` |
| "company figures, December 2026" | `Business.astro`, the FAQ in `site.ts` |
| "Eleven ways to earn" | `Business.astro` |
| "$50,000 of the $200,000" | `Lab.astro` |

| To do this | Change this |
| --- | --- |
| Publish ownership percentages | `flags.publishOwnership` in `site.ts` |
| Mark a revenue stream as earning | `earning: true` on that stream, only once confirmed |
| Turn on analytics | `analytics.provider` in `site.ts` |
| Copy form messages to the team inbox | `MAIL_TO` in `wrangler.jsonc` |
| Replace a product picture | add the file to `src/assets/shots/` and to `shots` in `ProductArt.astro` |

## Go live

`nicle.tech` already uses Cloudflare nameservers.

1. In [Resend](https://resend.com), add the domain `nicle.tech`, add the DNS records it shows to Cloudflare, and create an API key.
2. `npx wrangler login`, using the Cloudflare account that holds `nicle.tech`.
3. `npm run deploy`. This attaches the site to `nicle.tech`.
4. `npx wrangler secret put RESEND_API_KEY`, then paste the key.
5. In Cloudflare, for `nicle.tech`: turn on **SSL/TLS > Always Use HTTPS**, and add the **Redirect from WWW to root** rule template, with a proxied DNS record for `www`.
6. Send a real message through the form and check that it arrives at mrhc@nicerapp.cloud, including the spam folder.

Until step 4 is done the form does not pretend to work. It tells the visitor the message did not send and opens the same message in their email app.

## Pictures and placeholders

| Item | What is there now |
| --- | --- |
| N mark in the hero, icon and share image | Redrawn as vector from `nicle-logo.png`, which is 220 × 63 pixels. Replace with the original vector: `NMark.astro`, `public/favicon.svg` |
| NicerApp | Real desktop screenshot. One chat row was removed because it showed a personal Nicer number and photo |
| NicerWave | Real screenshot of a Vin, cropped above the view count |
| Nicer Meet, Developer API | Real screenshots of the public pages, December 2026 |
| NicerMail, Miva, Nicer AI Plus, Send Am, By Gone, Nicer AI workstation | **Placeholder drawings**, each captioned "Illustration, not a screenshot" |
| Nicer AI lab | Concept drawing, captioned as a plan. The room layout is an illustration of the four stated goals |

## Claims guardrails

Check any copy change against these.

1. The lab is planned. Never imply land, a building, hardware or lab staff.
2. Send Am and By Gone are beta. The Nicer AI workstation is in development.
3. End-to-end encryption applies to NicerApp chats only, never NicerWave.
4. Miva is in-house. Nicer AI Plus may use third-party providers such as Google Gemini and SiliconFlow.
5. No invented metrics, partners, investors, credits, dates or live activity. Recognition is MongoDB for Startups and NVIDIA Inception only.
6. Nicle is for the world, not only Africa, and is not a subsidiary of any company.
7. "Codes arrive faster than Gmail" is the founder's experience, not a benchmark.
8. Quote the founder's positioning exactly.
