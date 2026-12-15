/**
 * Everything on nicle.tech that can change lives in this file:
 * statuses, traction, the ask, links, team. Edit here, rebuild, done.
 *
 * Before changing a status or a figure, re-read the claims guardrails in README.md.
 */

export type Status = 'live' | 'beta' | 'dev' | 'planned';

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  beta: 'Beta',
  dev: 'In development',
  planned: 'Planned',
};

/* ---------- Switches waiting on the founder ---------- */

export const flags = {
  /** Ownership percentages stay off the page until the founder confirms. */
  publishOwnership: false,
};

export const analytics: { provider: 'none' | 'plausible'; domain: string; src: string } = {
  /** 'none' loads nothing. Hooks still fire as `nicle:track` events. */
  provider: 'none',
  domain: 'nicle.tech',
  src: 'https://plausible.io/js/script.js',
};

/* ---------- Company ---------- */

export const company = {
  url: 'https://nicle.tech',
  tagline: 'We change how technology is used.',
  emails: { founder: 'mrhc@nicerapp.cloud', team: 'we@nicleinc.com' },
  founderLinkedIn: 'https://www.linkedin.com/in/highness-chinedu',
  instagram: { handle: '@teamnicle', url: 'https://www.instagram.com/teamnicle' },
  address: '1 Nicle Way, Port Harcourt 500101, Rivers, Nigeria',
  sites: [
    { label: 'nicleinc.com', url: 'https://nicleinc.com' },
    { label: 'nicerapp.cloud', url: 'https://nicerapp.cloud' },
    { label: 'nicerwave.com', url: 'https://nicerwave.com' },
    { label: 'meet.nicerapp.cloud', url: 'https://meet.nicerapp.cloud' },
    { label: 'dev.nicerapp.cloud', url: 'https://dev.nicerapp.cloud' },
  ],
};

export const seo = {
  title: 'Nicle | We change how technology is used',
  description:
    'Nicle builds positive, super-intelligent technology for the world, starting from Nigeria. Seven products are live. The Nicer AI lab is planned, and you can help build it.',
};

/* ---------- Traction: always shown with the label ---------- */

export const traction = {
  label: 'Company figures, December 2026',
  users: { value: 2000, prefix: '~', suffix: '', text: 'users across NicerApp, NicerWave and Nicer AI since May 2026' },
  weekly: { value: 75, prefix: '~', suffix: '%', text: 'active weekly' },
  revenue: 'About $150',
  recognition: [
    { name: 'MongoDB for Startups', detail: 'Accepted, Inspire tier. $500 in Atlas credits and 200 million Voyage AI tokens.' },
    { name: 'NVIDIA Inception', detail: 'Member.' },
  ],
};

/* ---------- Products ---------- */

export interface Link { label: string; url: string }
export interface Product {
  id: string;
  name: string;
  status: Status;
  line: string;
  body: string;
  points: string[];
  note?: string;
  links: Link[];
}

export const stores = {
  nicerapp: {
    apple: 'https://apps.apple.com/app/id6794080010',
    google: 'https://play.google.com/store/apps/details?id=com.nicerapps.nicle',
  },
  nicerwave: {
    apple: 'https://apps.apple.com/app/id6818673106',
    google: 'https://play.google.com/store/apps/details?id=com.nicerbook.nicle',
  },
};

export const products: Product[] = [
  {
    id: 'nicerapp',
    name: 'NicerApp',
    status: 'live',
    line: 'A private messenger where people reach you without your SIM number.',
    body: 'You give out a +10 Nicer number instead. Chats are end-to-end encrypted, and they keep working on 2G.',
    points: [
      'End-to-end encrypted chats on iOS, Android and web',
      '“Hey Nicer” voice commands',
      'Works on 2G, with offline sync',
      'Hidden chats with Komot Body and Lock Land',
    ],
    links: [
      { label: 'App Store', url: stores.nicerapp.apple },
      { label: 'Google Play', url: stores.nicerapp.google },
      { label: 'nicerapp.cloud', url: 'https://nicerapp.cloud' },
    ],
  },
  {
    id: 'nicermail',
    name: 'NicerMail',
    status: 'live',
    line: 'Free email that lives inside your messenger.',
    body: 'Every NicerApp user can have an address at nicerapp.cloud, with the inbox right beside their chats. Sign-up codes, receipts and letters land where they already are.',
    points: ['Your own name@nicerapp.cloud', '7 GB free', 'Built into NicerApp, so there is one app to open'],
    note: 'In our founder’s own experience, verification codes arrive faster than they do on Gmail. That is his day-to-day use, not a tested benchmark.',
    links: [{ label: 'Get it in NicerApp', url: 'https://nicerapp.cloud' }],
  },
  {
    id: 'nicermeet',
    name: 'Nicer Meet',
    status: 'live',
    line: 'Meetings that start with a link.',
    body: 'Share a link and people join. The free plan is big enough for a class, a church group or a whole company call.',
    points: ['Free: up to 50 people for 2 hours', 'Pro: $3 a month, up to 1,000 people for 8 hours'],
    links: [{ label: 'meet.nicerapp.cloud', url: 'https://meet.nicerapp.cloud' }],
  },
  {
    id: 'nicerwave',
    name: 'NicerWave',
    status: 'live',
    line: 'The first highly customizable social operating system.',
    body: 'In our founder’s words, it is where people’s voices are heard without followers, everybody becomes a star and grows, and the platform cares deeply about people and creators.',
    points: [
      'Vins, dramas and Japa mode',
      'NicerWorth tiers, creator earnings and payouts',
      'Nicer Market, with an AI salesperson that speaks English and Nigerian Pidgin',
    ],
    note: 'NicerWave messages are not end-to-end encrypted. That protection applies to NicerApp chats.',
    links: [
      { label: 'App Store', url: stores.nicerwave.apple },
      { label: 'Google Play', url: stores.nicerwave.google },
      { label: 'nicerwave.com', url: 'https://nicerwave.com' },
    ],
  },
  {
    id: 'miva',
    name: 'Miva',
    status: 'live',
    line: 'Our in-house AI voice assistant. It understands Nigerian Pidgin.',
    body: 'Talk to Miva the way you talk to people. It is built by Nicle, and it is the line of work the planned Nicer AI lab exists to deepen.',
    points: ['Built in-house', 'Voice first', 'Understands Nigerian Pidgin'],
    links: [],
  },
  {
    id: 'aiplus',
    name: 'Nicer AI Plus',
    status: 'live',
    line: 'An AI assistant for questions, writing and images.',
    body: 'Nicer AI Plus is a separate product from Miva, and we are open about how it runs.',
    points: ['Takes prompts and images', 'Available by subscription'],
    note: 'Prompts and images may go to third-party providers such as Google Gemini and SiliconFlow.',
    links: [],
  },
  {
    id: 'api',
    name: 'Developer API',
    status: 'live',
    line: 'Meeting rooms and Verify codes for other people’s products.',
    body: 'Developers can add Nicer meeting rooms and one-time Verify codes to what they are building, and pay for what they use.',
    points: ['Meeting rooms', 'Verify codes', 'Usage-based pricing'],
    links: [{ label: 'dev.nicerapp.cloud', url: 'https://dev.nicerapp.cloud' }],
  },
  {
    id: 'sendam',
    name: 'Send Am',
    status: 'beta',
    line: 'Big files, small wait.',
    body: 'Send Am shrinks a 500 MB video to about 100 MB with no visible quality loss, even for 8K. It also sends files phone to phone without internet, like Xender.',
    points: ['500 MB down to about 100 MB', 'Sends without internet', 'In beta testing'],
    links: [],
  },
  {
    id: 'bygone',
    name: 'By Gone',
    status: 'beta',
    line: 'An open-world gangster game set in Africa and Nigerian states.',
    body: 'Built on Godot. Players outside Nigeria get settings based on where they are.',
    points: ['Open world', 'Location-based settings', 'In beta testing'],
    links: [],
  },
  {
    id: 'workstation',
    name: 'Nicer AI workstation',
    status: 'dev',
    line: 'AI for design and office work.',
    body: 'One place for the documents and designs people make at work. It is in development, and launching it is one of our 12-month goals.',
    points: ['Design work', 'Office work', 'Not released yet'],
    links: [],
  },
  {
    id: 'ai-lab',
    name: 'Nicer AI lab',
    status: 'planned',
    line: 'A planned lab in Port Harcourt to train the next Miva.',
    body: 'No land has been bought yet. The plan is below, along with what it needs to happen.',
    points: ['Next-generation Miva models', 'Low-bandwidth and on-device AI', 'Skilled jobs and training'],
    links: [{ label: 'Read the plan', url: '#lab' }],
  },
];

/* ---------- Why now ---------- */

export const constraints = [
  { hard: 'Weak networks', answer: 'Messages still get through on 2G.', product: 'NicerApp' },
  { hard: 'Expensive data', answer: 'Chats sync offline and catch up when there is a connection.', product: 'NicerApp' },
  { hard: 'Modest phones', answer: 'Email lives inside the messenger, so one app does the job of two.', product: 'NicerMail' },
  { hard: 'Many languages', answer: 'Miva understands Nigerian Pidgin when you speak to it.', product: 'Miva' },
  { hard: 'Private numbers', answer: 'A +10 Nicer number makes you reachable. Your SIM number stays yours.', product: 'NicerApp' },
];

/* ---------- The lab (planned) ---------- */

export const lab = {
  rooms: [
    { id: 'voice', title: 'Language and voice', text: 'Train next-generation Miva models that understand Nigerian Pidgin and African languages.' },
    { id: 'device', title: 'Small phones, weak networks', text: 'Build low-bandwidth and on-device AI that runs where the cloud is slow or too expensive.' },
    { id: 'wave', title: 'Models behind NicerWave', text: 'Develop the AI salesperson and the moderation models that NicerWave depends on.' },
    { id: 'people', title: 'Jobs and training', text: 'Create skilled jobs and training in Africa, instead of only consuming foreign AI.' },
  ],
  miva: [
    { when: 'Today', status: 'live' as Status, text: 'Miva is our in-house voice assistant. It understands Nigerian Pidgin.' },
    { when: 'With the lab', status: 'planned' as Status, text: 'Next-generation Miva models, trained for Nigerian Pidgin and African languages.' },
    { when: 'Then', status: 'planned' as Status, text: 'Low-bandwidth and on-device versions, for modest phones and weak networks.' },
  ],
  roadmap: [
    { title: 'Funding', text: 'Investment, grants and compute credits. This is where we are now.', now: true },
    { title: 'Space and hardware', text: 'Secure a space in Port Harcourt and the machines to train on.' },
    { title: 'First model milestones', text: 'Train and evaluate the next generation of Miva.' },
    { title: 'Training cohorts', text: 'Bring people in to learn the work and do it.' },
  ],
  pipeline: [
    { title: 'Data', text: 'Speech and text in Nigerian Pidgin and African languages' },
    { title: 'Training', text: 'Miva, salesperson and moderation models' },
    { title: 'Evaluation', text: 'Tested on language, modest phones and weak networks' },
    { title: 'Deployment', text: 'Into NicerApp and NicerWave' },
  ],
};

/* ---------- Growth loop ---------- */

export const growthLoop = [
  { title: 'Watch a Vin in NicerApp', text: 'Short video reaches people in the messenger they already open.' },
  { title: 'Engage', text: 'They react, reply and want more.' },
  { title: 'Join NicerWave', text: 'The full platform is one step away.' },
  { title: 'Link accounts', text: 'Both apps know it is the same person.' },
  { title: 'Invite contacts', text: 'New people arrive in NicerApp, and the loop starts again.' },
];

/* ---------- Business model ---------- */

export const revenueGroups = {
  subs: 'Subscriptions',
  share: 'Share of a sale',
  usage: 'Usage and ads',
} as const;

export interface Stream {
  name: string; price: string; unit?: string; text: string;
  group: keyof typeof revenueGroups;
  /** Set true only when the founder has confirmed this stream is earning. */
  earning: boolean;
}

export const streams: Stream[] = [
  { name: 'Nicle Verified', price: '$3', unit: 'a month, or $1 a week', text: 'A paid verified badge.', group: 'subs', earning: false },
  { name: 'Nicer AI subscriptions', price: 'Subscription', text: 'Paid access to Nicer AI.', group: 'subs', earning: false },
  { name: 'Nicer Pro', price: 'Subscription', text: 'The paid tier for people who want more.', group: 'subs', earning: false },
  { name: 'NicerMail storage', price: '~₦800', unit: 'per GB', text: 'Extra space beyond the free 7 GB.', group: 'subs', earning: false },
  { name: 'Gifting', price: '~15%', text: 'Our share when people send gifts to creators.', group: 'share', earning: false },
  { name: 'Nicer Market', price: '10%', text: 'Our share of what sells in Nicer Shop and Market.', group: 'share', earning: false },
  { name: 'Paid meetings', price: '10%', text: 'Our share when a host charges for a meeting.', group: 'share', earning: false },
  { name: 'Nicle Ads', price: 'Ad spend', text: 'Businesses pay to reach people on Nicle products.', group: 'usage', earning: false },
  { name: 'Nicer Bots', price: 'Paid bots', text: 'Bots as a paid product.', group: 'usage', earning: false },
  { name: 'Miva calls', price: 'Per minute', text: 'Voice calls with Miva, billed by the minute.', group: 'usage', earning: false },
  { name: 'Developer API', price: 'Per use', text: 'Meeting rooms and Verify codes at dev.nicerapp.cloud.', group: 'usage', earning: false },
];

/* ---------- Team ---------- */

export const team = [
  { name: 'Highness Chinedu Lezieanya', role: 'Founder and CEO', ownership: '75%', link: company.founderLinkedIn },
  { name: 'Obichi Friday', aka: 'also named Justice Friday', role: 'Co-founder', ownership: '25%' },
  { name: 'Kiowa Assing George', role: 'CFO' },
  { name: 'Divine Amadi', role: 'Product manager and software engineer' },
  { name: 'Confidence Oluebubechi', role: 'Head of Marketing' },
] as { name: string; role: string; aka?: string; ownership?: string; link?: string }[];

/* ---------- The ask ---------- */

export const ask = {
  amount: '$200,000',
  round: 'Pre-seed',
  terms: [
    { value: 'SAFE', label: 'Simple agreement for future equity' },
    { value: '$1.67M', label: 'Post-money cap' },
    { value: '12 months', label: 'Runway' },
  ],
  funds: [
    { name: 'Infrastructure', pct: 30, amount: '$60k', text: 'Keeping the live products fast and dependable as they grow.', color: '#1f8bff' },
    { name: 'User acquisition', pct: 30, amount: '$60k', text: 'Growing from about 2,000 users towards 25,000.', color: '#e02bbd' },
    { name: 'Nicer AI lab', pct: 25, amount: '$50k', text: 'Moving the planned lab from paper to its first phase.', color: '#4b55ff' },
    { name: 'Team', pct: 15, amount: '$30k', text: 'The people who build and support it all.', color: '#ff4a55' },
  ],
  goals: [
    { big: '25,000', text: 'users' },
    { big: 'Six', text: 'revenue streams earning' },
    { big: 'Next Miva', text: 'next-generation models' },
    { big: 'Workstation', text: 'Nicer AI workstation launched' },
  ],
};

export const supportTypes = [
  { id: 'investment', label: 'Investment', text: 'Join the $200,000 pre-seed round.' },
  { id: 'grant', label: 'Grants', text: 'Fund the lab, the language work or the training.' },
  { id: 'credits', label: 'Cloud and GPU credits', text: 'Give our models somewhere to train.' },
  { id: 'partnership', label: 'Partnerships', text: 'Bring Nicle products to the people you serve.' },
  { id: 'mentorship', label: 'Mentorship', text: 'Lend us your experience and your network.' },
  { id: 'other', label: 'Something else', text: 'Press, hiring or a question.' },
];

/* ---------- FAQ ---------- */

export const faq = [
  {
    q: 'What exactly is end-to-end encrypted?',
    a: 'NicerApp chats are end-to-end encrypted. NicerWave messages are not end-to-end encrypted. We say both so nobody has to guess.',
  },
  {
    q: 'What is the difference between Miva and Nicer AI Plus?',
    a: 'Miva is our in-house voice assistant, and it understands Nigerian Pidgin. Nicer AI Plus is a separate assistant that may send prompts and images to third-party providers such as Google Gemini and SiliconFlow. The planned lab exists to deepen the in-house side.',
  },
  {
    q: 'Which products are not live yet?',
    a: 'Send Am and By Gone are in beta testing. The Nicer AI workstation is in development. The Nicer AI lab is planned. Everything else on this page marked Live is available now.',
  },
  {
    q: 'Does the Nicer AI lab exist today?',
    a: 'No. It is planned for Port Harcourt, Nigeria, and no land has been bought yet. The drawings on this page show the plan. Our engineering is already based in Port Harcourt, so the lab would build on an existing team.',
  },
  {
    q: 'How do you define your traction figures?',
    a: 'They are company figures as of December 2026: about 2,000 users across NicerApp, NicerWave and Nicer AI since May 2026, about 75% active weekly, and about $150 in first revenue.',
  },
  {
    q: 'Can I help if I do not invest?',
    a: 'Yes. Grants, cloud and GPU credits, partnerships and mentorship all move this forward. Choose the one that fits in the form above and we will reply by email.',
  },
  {
    q: 'Why is this site on a .tech address?',
    a: 'nicle.tech is Nicle’s primary investor-facing website.',
  },
];
