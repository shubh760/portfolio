export type CaseId =
  | 'magiquip'
  | 'kounter'
  | 'omniva'
  | 'ekissan'
  | 'petmojo'
  | 'moqabrew'
  | '14vgames';

export interface CaseStudy {
  id: CaseId;
  index: string;
  name: string;
  company: string;
  role: string;
  period: string;
  domain: string;
  problem: string;
  intervention: string;
  outcome: string;
  result: string;
  deliverables: string[];
  stack: string[];
  previewLabel: string;
  url?: string;
  urlLabel?: string;
  inLedger?: boolean;
}

export const profile = {
  name: 'Shubham Dutta',
  title: 'Senior Flutter Developer & Mobile Systems Architect',
  location: 'India',
  email: 'shubhamdutta801410@gmail.com',
  phone: '+91-9873398436',
  phoneHref: 'tel:+919873398436',
  linkedin: 'https://www.linkedin.com/in/shubham-dutta-27570120a',
  magiquip: 'https://magiquip.com',
  education: {
    degree: 'B.Tech in Computer Science',
    school: 'Satyug Darshan Institute of Technology & Engineering, Faridabad',
  },
} as const;

export const resumeUrl = '/Shubham_Dutta_Flutter_Developer_Resume_2026.pdf';
export const resumeFilename = 'Shubham_Dutta_Flutter_Developer_Resume_2026.pdf';

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'capabilities', label: 'Specs' },
  { id: 'doctrine', label: 'About' },
  { id: 'record', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const proof = [
  { value: '50%', label: 'Load time removed', source: 'Kounter' },
  { value: '0', label: 'Recurring crash reports', source: 'Kounter' },
  { value: '10+', label: 'Callers in one clinical room', source: 'Omniva Telehealth' },
  { value: '4+', label: 'Years in mobile', source: 'Shipped products & Magiquip' },
] as const;

export const caseStudies: CaseStudy[] = [
  {
    id: 'magiquip',
    index: '01',
    name: 'Magiquip',
    company: 'Magiquip',
    role: 'Founder & Owner',
    period: 'Current',
    domain: 'Mobile release management and binary distribution platform',
    problem:
      'Mobile teams scatter APK, AAB and IPA builds across chats, skip QA checks before release and discover crashes only after users do.',
    intervention:
      'Built and own Magiquip: visual release graphs, tester share links with vanity URLs, QA checklists with blocker freeze gates, crash telemetry and alert webhooks.',
    outcome: 'One release pipeline from build upload to gated rollout, with alerts to Slack, Teams and Discord.',
    result: 'Owner · mobile release platform',
    deliverables: [
      'Android (APK/AAB) and iOS (IPA) binary distribution',
      'Visual release graphs and vanity share links',
      'QA checklists with blocker freeze gates',
      'Crash telemetry, CI/agent integrations and team alerts',
    ],
    stack: ['Release Pipelines', 'APK / AAB / IPA', 'Crash Telemetry', 'Webhooks', 'CI Integrations'],
    previewLabel: 'Magiquip release gate monitor',
    url: 'https://magiquip.com',
    urlLabel: 'magiquip.com',
    inLedger: true,
  },
  {
    id: 'kounter',
    index: '02',
    name: 'Kounter',
    company: 'Almonds AI',
    role: 'Flutter Developer',
    period: 'Current',
    domain: 'Multi-brand loyalty platform, deployed for Casio, Hamdard and Everest',
    problem:
      'A legacy Flutter codebase that started slowly, leaked memory and kept crashing in production.',
    intervention:
      'Refactored the state architecture to BLoC, eliminated the leaks, led a full multi-device UI overhaul and engineered loyalty rules per brand.',
    outcome: 'Load time cut by 50%. Zero recurring crash reports.',
    result: '50% faster load, 0 recurring crashes',
    deliverables: [
      'State architecture rebuilt on BLoC',
      'Memory leaks traced and eliminated',
      'Interface overhauled across device sizes',
      'Brand-specific loyalty rules',
    ],
    stack: ['Flutter', 'Dart', 'BLoC', 'Firebase Crashlytics', 'REST APIs'],
    previewLabel: 'Kounter loyalty screen',
    inLedger: true,
  },
  {
    id: 'omniva',
    index: '03',
    name: 'Omniva Telehealth',
    company: 'Knovator Technologies',
    role: 'Senior Flutter Developer',
    period: 'Nov 2024 – Dec 2025',
    domain: 'Healthcare and real-time communications',
    problem:
      'Clinicians needed low-latency group video, messaging that respects roles, and one consistent experience on every screen.',
    intervention:
      'Engineered group video on the Agora SDK, built one-to-one and role-based chat over Socket.IO, redesigned the interface and integrated multi-currency payments.',
    outcome: '10+ people on one call. 20+ screens rebuilt. Crashes monitored in real time.',
    result: '10+ callers per room, 20+ screens rebuilt',
    deliverables: [
      'Group video for 10+ participants',
      'One-to-one and role-based group chat',
      '20+ screens redesigned',
      'Multi-currency payment flows',
    ],
    stack: ['Flutter', 'Agora SDK', 'Socket.IO', 'Multi-Currency Payments', 'BLoC'],
    previewLabel: 'Omniva clinical video room',
    inLedger: true,
  },
  {
    id: 'ekissan',
    index: '04',
    name: 'EKissanCredit',
    company: 'BankBenchers',
    role: 'Flutter Developer',
    period: 'Jun 2024 – Sep 2024',
    domain: 'NBFC and agricultural lending',
    problem:
      'Farmer loans ran on paper. Eligibility across several crops and plots was worked out by hand.',
    intervention:
      'Digitized the loan journey end to end: land record APIs, Aadhaar authentication, bank onboarding, and calculation logic for many crops on many plots.',
    outcome: 'A fully digital loan workflow, with the manual processing steps gone.',
    result: 'Paper loan workflow made fully digital',
    deliverables: [
      'Land record API integration',
      'Aadhaar authentication',
      'Bank onboarding flow',
      'Multi-crop, multi-land calculation engine',
    ],
    stack: ['Flutter', 'Aadhaar Auth', 'Land Records API', 'Dynamic Calculation Engine', 'BLoC'],
    previewLabel: 'EKissanCredit eligibility calculator',
    inLedger: true,
  },
  {
    id: 'petmojo',
    index: '05',
    name: 'PetMojo',
    company: 'PetMojo',
    role: 'Flutter Developer',
    period: 'Sep 2022 – Mar 2024',
    domain: 'Consumer service booking marketplace',
    problem:
      'Booking had to work end to end, with live pricing and tax at checkout and strict parity with the Figma files on every device.',
    intervention:
      'Built the full booking and Razorpay payment pipelines, matched the Figma designs responsively and watched Crashlytics to catch faults early.',
    outcome: 'A production-stable marketplace and checkout across form factors.',
    result: 'Production-stable booking and checkout',
    deliverables: [
      'End-to-end booking pipeline',
      'Razorpay checkout with dynamic pricing and tax',
      'Responsive interface matched to Figma',
      'Firebase Crashlytics monitoring',
    ],
    stack: ['Flutter', 'Razorpay', 'Firebase Crashlytics', 'Figma-to-Code', 'REST APIs'],
    previewLabel: 'PetMojo booking checkout',
    inLedger: true,
  },
  {
    id: 'moqabrew',
    index: '06',
    name: 'Moqa Brew',
    company: 'Independent Build',
    role: 'Mobile Engineer',
    period: 'Shipped',
    domain: 'Mobile ordering and menu experience for a café',
    problem:
      'Ordering coffee on a phone needs to stay fast: browse, customize size or milk, check out and pick up without friction.',
    intervention:
      'Built a clean café mobile experience covering categorized drinks, live customization, pickup scheduling and order summary.',
    outcome: 'A brisk, tap-light café app built for repeat morning orders.',
    result: 'Mobile café ordering experience',
    deliverables: [
      'Categorized menu and item customization',
      'Cart and pickup slot flow',
      'Responsive mobile UI across screen sizes',
    ],
    stack: ['Flutter', 'Dart', 'State Management', 'Responsive UI'],
    previewLabel: 'Moqa Brew café ordering screen',
  },
  {
    id: '14vgames',
    index: '07',
    name: '14V Games',
    company: 'In Development',
    role: 'Creator & Mobile Engineer',
    period: 'Building',
    domain: 'Multi-game hub — multiple quick-play games inside one app',
    problem:
      'Installing separate apps for quick games bloats storage and breaks momentum between sessions.',
    intervention:
      'Architecting a single modular mobile app that loads multiple mini-games cleanly inside one shell with shared state and scoring.',
    outcome: 'Active build — multiple games running inside one lightweight app.',
    result: 'Multi-game mobile hub in development',
    deliverables: [
      'Modular hub architecture for multiple games',
      'Low-overhead frame-responsive gameplay views',
      'Shared session state and score tracking',
    ],
    stack: ['Flutter', 'Dart', 'Modular Architecture', '60 FPS Rendering'],
    previewLabel: '14V Games interactive hub',
  },
];

export const ledgerStudies = caseStudies.filter((study) => study.inLedger);

export const capabilities = [
  {
    name: 'Core mobile systems',
    line: 'State that can be reasoned about, on every screen size.',
    items: [
      { tech: 'Flutter, Dart', shipped: 'Client & independent apps' },
      { tech: 'BLoC architecture', shipped: 'Kounter, Omniva, EKissanCredit' },
      { tech: 'Firebase Crashlytics', shipped: 'Kounter, PetMojo' },
      { tech: 'REST APIs', shipped: 'Kounter, PetMojo' },
    ],
  },
  {
    name: 'Real-time infrastructure',
    line: 'Video and messaging that hold up when the room fills.',
    items: [
      { tech: 'Agora SDK', shipped: 'Omniva, group video' },
      { tech: 'Socket.IO', shipped: 'Omniva, role-based chat' },
    ],
  },
  {
    name: 'Payments and onboarding',
    line: 'The steps where a failure costs someone money.',
    items: [
      { tech: 'Razorpay', shipped: 'PetMojo' },
      { tech: 'Multi-currency gateways', shipped: 'Omniva' },
      { tech: 'Aadhaar, land records', shipped: 'EKissanCredit' },
    ],
  },
  {
    name: 'Release ops and tooling',
    line: 'What ships the app and watches it after.',
    items: [
      { tech: 'Magiquip platform', shipped: 'Owner, magiquip.com' },
      { tech: 'Go, C++', shipped: 'Core stack' },
      { tech: 'Firebase Auth', shipped: 'Core stack' },
      { tech: 'Build Runner, CodeGen', shipped: 'Core stack' },
      { tech: 'Git, Agile', shipped: 'Core stack' },
    ],
  },
] as const;
