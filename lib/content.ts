export const BRAND_NAME = "Monoversal Hub";
export const BRAND_SLOGAN = "Build fast, grow faster.";
export const BRAND_LOGO_PATH = "/images/monoversal_logo_mark_1798818008108.jpg";
export const STUDIO_EMAIL = "monoversalhub@gmail.com";
export const CALENDLY_BOOKING_URL = "https://calendly.com/monoversalhub/discovery-call";

export interface CaseStudy {
  id: number;
  client: string;
  metric: string;
  title: string;
  summary: string;
  tag: string;
  story: string;
  before: string;
  after: string;
  variant: "light" | "dark" | "warm";
  domain: string;
  previewImage: string;
  previewAlt: string;
  beforeKind: "bio" | "nav" | "clinic";
  beforeHeading: string;
  beforeItems: string[];
  afterHeadline: string;
  afterSub: string;
  afterCta: string;
  afterProof: string;
  afterTone: "cream" | "dark";
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 0,
    client: "Concept teardown · YouTube educator",
    metric: "+4.2x opt-ins",
    title: "Cohort Enrollment Page",
    summary: "Replaces a 7-link bio menu with one clear syllabus and enrollment button.",
    tag: "6-Week Cohort Concept",
    story:
      "Illustrative scenario: viewers tap a bio link with 7 competing options and leave before finding the cohort. A single syllabus page removes every distraction and points straight to one enrollment button.",
    before: "1.1% opt-in",
    after: "4.6% opt-in",
    variant: "light",
    domain: "cohort.example.co",
    previewImage: "/images/client_maya_studio_1798576180356.jpg",
    previewAlt: "Illustrative creator workspace at a sunlit oak desk",
    beforeKind: "bio",
    beforeHeading: "Bio menu · 7 competing links",
    beforeItems: [
      "Watch Latest YouTube Video",
      "Free Starter Kit",
      "Join Discord Community",
      "Desk & Camera Gear",
      "Read Weekly Newsletter",
      "6-Week Cohort (buried link)",
    ],
    afterHeadline: "Ship your strongest portfolio system in 6 weeks.",
    afterSub:
      "Live weekly critiques, clear syllabus, and zero fluff—built directly for practicing designers.",
    afterCta: "Reserve your cohort seat",
    afterProof: "Illustrative target · Single-offer focus",
    afterTone: "cream",
  },
  {
    id: 1,
    client: "Concept teardown · Executive coach",
    metric: "38% qualified",
    title: "Retainer Fit & Booking Page",
    summary: "Guides podcast listeners through a 4-question fit check before Calendly booking.",
    tag: "Advisory Sprint Concept",
    story:
      "Illustrative scenario: unqualified discovery calls fill the calendar when listeners land straight on a raw booking link. Adding a 4-question fit check sets clear scope before Calendly.",
    before: "14% qualified",
    after: "38% qualified",
    variant: "dark",
    domain: "advisory.example.co",
    previewImage: "/images/client_david_advisory_1798576179558.jpg",
    previewAlt: "Illustrative executive advisory lounge setting",
    beforeKind: "bio",
    beforeHeading: "Raw calendar link · Zero context",
    beforeItems: [
      "Direct Calendly link from show notes",
      "No offer scope or pricing anchor",
      "No fit criteria before booking",
      "Unfiltered calls on the calendar",
    ],
    afterHeadline: "Calm executive advisory for post-Series A leaders.",
    afterSub: "Take a 60-second fit check before picking a time on the calendar.",
    afterCta: "Start the fit check",
    afterProof: "Illustrative target · Pre-qualified calls",
    afterTone: "dark",
  },
  {
    id: 2,
    client: "Concept teardown · Local clinic",
    metric: "29 bookings/mo",
    title: "Smile Consultation Page",
    summary: "Bypasses a slow 12-page clinic site for visitors arriving from Google Maps.",
    tag: "In-Person Consult Concept",
    story:
      "Illustrative scenario: local search and Maps visitors land on a crowded clinic site and bounce. A single consultation page turns local intent into booked chairs.",
    before: "9 bookings/mo",
    after: "29 bookings/mo",
    variant: "light",
    domain: "consult.example.co",
    previewImage: "/images/case_dental_interior_1798811849022.jpg",
    previewAlt: "Illustrative sunlit boutique consultation lounge",
    beforeKind: "clinic",
    beforeHeading: "12-page clinic website · Slow mobile load",
    beforeItems: [
      "Home",
      "About Us",
      "Services",
      "Insurance",
      "Team Bios",
      "Blog",
      "Forms",
      "Contact",
    ],
    afterHeadline: "A calm, unhurried smile consultation in 45 minutes.",
    afterSub:
      "One clear visit plan, transparent fee range, and instant appointment request from Google Maps.",
    afterCta: "Book your consultation",
    afterProof: "Illustrative target · Mobile-first flow",
    afterTone: "cream",
  },
  {
    id: 3,
    client: "Concept teardown · Course creator",
    metric: "5.9% checkout",
    title: "Flagship Self-Paced Course",
    summary: "Focused long-form sales page built for newsletter launch weeks.",
    tag: "Annual Pass Concept",
    story:
      "Illustrative scenario: a calm, proof-driven page for newsletter launch week with zero top-bar navigation exits competing with checkout.",
    before: "2.3% checkout",
    after: "5.9% checkout",
    variant: "warm",
    domain: "learn.example.co",
    previewImage: "/images/client_tomas_film_1798576180353.jpg",
    previewAlt: "Illustrative creator editing and writing studio",
    beforeKind: "nav",
    beforeHeading: "Multi-offer site · 6 top-bar exits",
    beforeItems: [
      "Courses",
      "Presets",
      "Podcast",
      "Gear List",
      "Journal",
      "Shop All",
    ],
    afterHeadline: "Shoot documentary visuals with natural light alone.",
    afterSub: "Six focused lessons, real edit breakdowns, and lifetime updates—no navigation leaks.",
    afterCta: "Get the Annual Pass",
    afterProof: "Illustrative target · Launch week",
    afterTone: "cream",
  },
];

export interface ScenarioSlide {
  id: string;
  eyebrow: string;
  title: string;
  imageSrc: string;
  alt: string;
}

export const SCENARIO_SLIDES: ScenarioSlide[] = [
  {
    id: "scenario-creator-cohort",
    eyebrow: "Illustrative scenario · YouTube educator",
    title: "One syllabus page replaces a 7-link bio menu for cohort launches.",
    imageSrc: "/images/client_maya_studio_1798576180356.jpg",
    alt: "Creator workspace concept for a cohort enrollment landing page",
  },
  {
    id: "scenario-executive-coach",
    eyebrow: "Illustrative scenario · Executive coach",
    title: "A 4-question fit check pre-qualifies listeners before Calendly.",
    imageSrc: "/images/client_david_advisory_1798576179558.jpg",
    alt: "Modern advisory studio concept for a coaching fit-check page",
  },
  {
    id: "scenario-podcast-host",
    eyebrow: "Illustrative scenario · Podcast host",
    title: "Show-note traffic lands on one offer written in the host's own voice.",
    imageSrc: "/images/client_claire_podcast_1798576179990.jpg",
    alt: "Podcast studio concept for a single-offer conversion page",
  },
  {
    id: "scenario-course-creator",
    eyebrow: "Illustrative scenario · Newsletter launch",
    title: "Zero top-bar exits keep newsletter readers focused on checkout.",
    imageSrc: "/images/client_tomas_film_1798576180353.jpg",
    alt: "Editing studio concept for a focused course sales page",
  },
  {
    id: "scenario-local-studio",
    eyebrow: "Illustrative scenario · Boutique studio",
    title: "One calm scroll turns Maps and referral clicks into booked consults.",
    imageSrc: "/images/client_priya_studio_1798576180845.jpg",
    alt: "Sunlit studio concept for a consultation booking page",
  },
];

export interface ProblemCardItem {
  id: string;
  title: string;
  description: string;
  changeNote: string;
  variant: "dark" | "light";
}

export const PROBLEM_CARDS: ProblemCardItem[] = [
  {
    id: "bio-menu",
    title: "Warm interest hits a menu of links",
    description:
      "Someone finishes your video ready to work with you, taps your bio, and sees six equal buttons: newsletter, podcast, merch, Discord, YouTube, and your offer buried at the bottom.",
    changeNote:
      "One dedicated link goes straight to a page with one decision, so impulse turns into a booked call.",
    variant: "dark",
  },
  {
    id: "generic-sites",
    title: "Generic websites explain everything",
    description:
      "Multi-page sites force prospects to piece together your story, services, and pricing across four tabs.",
    changeNote: "Everything needed to say yes lives in one calm scroll.",
    variant: "light",
  },
  {
    id: "attention",
    title: "Attention is not the bottleneck",
    description:
      "You don’t need another content calendar. You need one trustworthy page that converts the views you already have.",
    changeNote: "Double down on the audience you already built.",
    variant: "light",
  },
];

export interface ProcessStepItem {
  number: string;
  pill: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: "01",
    pill: "01 · Discovery",
    title: "Discovery",
    description:
      "We look at where your visitors come from, pick your strongest offer, and pinpoint what makes people hesitate before booking.",
  },
  {
    number: "02",
    pill: "02 · Onboarding",
    title: "Onboarding",
    description:
      "One short intake form and a 30-minute call where you talk us through your offer in your own words. You share client wins and your calendar link—we write the page.",
  },
  {
    number: "03",
    pill: "03 · Design & Build",
    title: "Design & Build",
    description:
      "Clean editorial layout, interactive proof sections, and crisp readability across desktop, tablet, and phone—built to load fast.",
  },
  {
    number: "04",
    pill: "04 · Launch",
    title: "Launch",
    description:
      "Connected to your domain, Calendly or checkout flow, and backed by our 30-day material defect warranty for stress-free post-launch tweaks.",
  },
];

export type FaqCategory = "strategy" | "process" | "technical";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "one-page",
    category: "strategy",
    question: "Why one page instead of a full website?",
    answer:
      "When someone clicks from your YouTube video, podcast, or referral, they aren’t looking to browse your company history. They want to know if your offer solves their problem and how to book. One focused page removes every competing exit between interest and action.",
  },
  {
    id: "multiple-offers",
    category: "strategy",
    question: "I have multiple offers—won’t focusing on one lose buyers?",
    answer:
      "No—the opposite usually happens. Listing three or four equal offers above the fold creates decision fatigue, so warm prospects leave without picking any of them. We anchor the page around your highest-trust primary offer, and you can still route secondary products or waitlists quietly in email follow-ups or separate campaign links.",
  },
  {
    id: "link-in-bio-loss",
    category: "strategy",
    question: "Will I lose newsletter signups or subscribers without a link-in-bio?",
    answer:
      "People already subscribe directly on YouTube, Spotify, or your podcast player—rarely through a bio menu. Sending warm clicks to a dedicated offer page keeps motivated buyers focused on booking or enrolling, while people who aren’t ready yet can keep watching your content.",
  },
  {
    id: "audience-size",
    category: "strategy",
    question: "What if my audience isn’t huge yet?",
    answer:
      "You don’t need 100k followers for a single-offer page to pay off. If you’re getting steady clicks from videos, a niche newsletter, LinkedIn posts, or word-of-mouth referrals, converting even 3 to 5 additional warm buyers per month makes a far bigger difference than chasing extra reach.",
  },
  {
    id: "copy",
    category: "process",
    question: "Do I have to write all the copy myself?",
    answer:
      "No. We interview you for 30 minutes and pull directly from your existing videos, podcast episodes, testimonials, and client notes. You review and approve a finished draft that sounds unmistakably like you—never stiff agency copy.",
  },
  {
    id: "time-commitment",
    category: "process",
    question: "How much of my time does the 14-day sprint actually take?",
    answer:
      "Roughly one hour total across the two weeks: a 15-minute intake form during Discovery, a 30-minute onboarding interview, one async review of the design draft, and a 10-minute launch sign-off. We handle positioning, copywriting, build, and testing end to end.",
  },
  {
    id: "brand-voice",
    category: "process",
    question: "Will the page match my brand instead of looking like a generic funnel template?",
    answer:
      "Yes. We design every Monoversal Hub page from scratch around editorial typography, your real voice, and clear client proof—no fake countdown timers, flashing pop-ups, or aggressive internet-marketer templates that erode audience trust.",
  },
  {
    id: "existing-tools",
    category: "technical",
    question: "Can I connect my existing domain, Calendly, Tally, or checkout tool?",
    answer:
      "Yes. Your page launches on your own custom domain or subdomain (such as offer.yourdomain.com) and wires straight into whichever booking or payment stack you already use—Calendly, Tally, Cal.com, Stripe, ThriveCart, or Stan.",
  },
  {
    id: "existing-site",
    category: "technical",
    question: "What if I already have a website on Webflow, Squarespace, or WordPress?",
    answer:
      "You don’t have to delete or rebuild your main site. We can launch your Monoversal Hub page right on your primary domain or a clean subdomain and point your YouTube, podcast, and referral links straight to it—so your main site stays intact while warm traffic converts on one focused path.",
  },
  {
    id: "warranty",
    category: "technical",
    question: "What does the 30-day material defect warranty cover?",
    answer:
      "If anything breaks, shifts on mobile, or misfires with your booking or checkout embed within 30 days of launch, we fix it within 24 hours at no extra charge. Agreed headline and button copy tweaks during your first month live are included too.",
  },
];

export interface AnatomyLayer {
  index: number;
  title: string;
  timing: string;
  description: string;
  goal: string;
}

export const ANATOMY_LAYERS: AnatomyLayer[] = [
  {
    index: 0,
    title: "1. Promise match",
    timing: "0–3 sec",
    description:
      "Picks up the exact thread from your YouTube video or referral so visitors know they are in the right place.",
    goal: "Goal: Keep 100% of warm intent",
  },
  {
    index: 1,
    title: "2. Honest bottleneck",
    timing: "Scroll 1",
    description:
      "Names the real problem your buyer is tired of dealing with—without padded agency jargon.",
    goal: "Goal: Make the buyer feel understood",
  },
  {
    index: 2,
    title: "3. Proof & clear scope",
    timing: "Scroll 2",
    description:
      "Shows real outcomes, what is included, and who it is for before they ever click.",
    goal: "Goal: Remove hesitation before clicking",
  },
  {
    index: 3,
    title: "4. One focused action",
    timing: "Finish",
    description:
      "Sends every qualified visitor into one Calendly booking, application flow, or checkout.",
    goal: "Goal: Route every click to one offer",
  },
];

export interface SprintPhase {
  index: number;
  days: string;
  title: string;
  summary: string;
  detailTitle: string;
  detailDesc: string;
  timeNeeded: string;
  tone: "accent" | "muted" | "sage";
}

export const SPRINT_PHASES: SprintPhase[] = [
  {
    index: 0,
    days: "Days 1–2",
    title: "Discovery",
    summary: "Traffic & offer audit, competitor teardown, and single goal lock.",
    detailTitle: "Days 1–2: Discovery",
    detailDesc:
      "We audit your top YouTube videos, referral links, and current landing page to pinpoint where warm buyers drop off.",
    timeNeeded: "15 min async form",
    tone: "accent",
  },
  {
    index: 1,
    days: "Days 3–5",
    title: "Onboarding",
    summary: "30-minute interview, proof gathering, and full copy draft.",
    detailTitle: "Days 3–5: Onboarding",
    detailDesc:
      "A relaxed 30-minute interview where we pull out your real stories, client results, and write the full editorial copy.",
    timeNeeded: "30 min interview",
    tone: "muted",
  },
  {
    index: 2,
    days: "Days 6–11",
    title: "Design & Build",
    summary: "Custom layout, interactive visuals, and testing on every screen.",
    detailTitle: "Days 6–11: Design & Build",
    detailDesc:
      "We craft the bespoke page, interactive proof visuals, and test every button and form across mobile, tablet, and desktop.",
    timeNeeded: "1 async review",
    tone: "muted",
  },
  {
    index: 3,
    days: "Days 12–14",
    title: "Launch",
    summary: "Custom domain DNS, Calendly or checkout setup, and handoff.",
    detailTitle: "Days 12–14: Launch",
    detailDesc:
      "We connect your custom domain, wire up Calendly or checkout, verify analytics, and start your 30-day warranty.",
    timeNeeded: "10 min sign-off",
    tone: "sage",
  },
];

export const WARRANTY_ITEMS: string[] = [
  "100% ownership of code, copy & domain",
  "2 focused revision rounds during the sprint",
  "On-time 14-day delivery pledge from onboarding",
  "30-day defect warranty (24-hour fix SLA)",
];

export const SPRINT_PRICING = {
  price: "$2,500",
  priceValue: 2500,
  label: "100% upfront fixed fee",
  paymentTerms: "100% upfront · One payment, no retainer",
  turnaround: "14-day on-time delivery pledge",
  warranty: "30-day material defect warranty",
  summary:
    "One complete conversion page designed, written, built, and launched around a single offer—paid 100% upfront with zero ongoing retainer or surprise scope creep.",
  guarantees: [
    { label: "Ownership", value: "100% yours at launch" },
    { label: "Revisions", value: "2 focused rounds" },
    { label: "Timeline", value: "On-time 14-day pledge" },
  ],
  included: [
    "Discovery audit of your warm traffic & current funnel",
    "30-minute onboarding interview & full editorial copywriting",
    "Custom responsive design across mobile, tablet, and desktop",
    "2 focused revision rounds before final launch sign-off",
    "Custom domain DNS, Calendly booking, or checkout integration",
    "100% ownership handoff + 30-day defect warranty (24h fixes)",
  ],
  notIncluded: [
    "Multi-page corporate websites or blog architectures",
    "Multi-product e-commerce catalogs",
    "Paid ad management or cold outbound campaigns",
    "Ongoing monthly retainer fees",
  ],
};

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "google", label: "Google Business", href: "https://share.google/6c1WkqwBnE8dfnbSD" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/monovie-john-609849250" },
  { id: "github", label: "GitHub", href: "https://github.com/monoviejohn" },
  { id: "x", label: "X", href: "https://x.com/MonoviePJ" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/monoviepj" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@monoviepj" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/19MMkNfVQm/" },
];

export const BUILDER_PROFILE = {
  eyebrow: "Meet the builder",
  name: "Monovie John",
  role: "Founder & Lead Builder · Monoversal Hub",
  email: STUDIO_EMAIL,
  calendlyUrl: CALENDLY_BOOKING_URL,
  headline: "Direct craft, never handed off to an account manager.",
  body: "Monoversal Hub is a lean studio led directly by Monovie John. You work with the same builder from start to finish—sitting on your Discovery call, writing your copy, designing and building your page, guiding both revision rounds, wiring your Calendly or checkout flow, and handling every fix during your 30-day warranty. No invented results. No inflated claims.",
  portraitSrc: "/images/builder_studio_portrait_1798811822752.jpg",
  portraitAlt:
    "Studio portrait concept representing Monovie John, founder and lead builder of Monoversal Hub",
  commitments: [
    { label: "Delivery pledge", value: "14 days on time" },
    { label: "Revisions & rights", value: "2 rounds · 100% yours" },
    { label: "Post-launch fixes", value: "24-hour warranty SLA" },
  ],
};

export interface DiagnosticOption {
  id: string;
  title: string;
  desc: string;
  key?: string;
  notFit?: boolean;
  notFitHeadline?: string;
  notFitBody?: string;
  notFitSteps?: string[];
}

export interface DiagnosticStep {
  label: string;
  pct: number;
  title: string;
  sub: string;
  options: DiagnosticOption[];
}

export const DIAGNOSTIC_STEPS: DiagnosticStep[] = [
  {
    label: "Question 1 of 4 · Where your visitors come from",
    pct: 25,
    title: "Where does most of your warm traffic come from right now?",
    sub: "Pick the channel that already sends people who know your voice or work.",
    options: [
      {
        id: "youtube",
        title: "YouTube / Video",
        desc: "Viewers click from video descriptions or pinned comments.",
        key: "1",
      },
      {
        id: "newsletter",
        title: "Newsletter / Podcast",
        desc: "Subscribers or listeners ready for a deeper engagement.",
        key: "2",
      },
      {
        id: "local",
        title: "Local Search & Referrals",
        desc: "High-intent local buyers comparing providers right now.",
        key: "3",
      },
      {
        id: "cold",
        title: "Cold Paid Ads Only",
        desc: "Looking to convert strangers without an existing warm audience.",
        key: "4",
        notFit: true,
        notFitHeadline: "Build a warm audience loop before investing in a sprint.",
        notFitBody:
          "Single-offer editorial pages convert best when visitors already recognize your voice, teaching, or referrals. Cold ad funnels rely on different testing cycles and offer economics.",
        notFitSteps: [
          "Publish 8–12 focused videos, essays, or podcast episodes addressing your buyer’s core problem.",
          "Track which topic drives the highest organic replies or DMs.",
          "Revisit the 2-Min Assessment once warm clicks arrive consistently each week.",
        ],
      },
    ],
  },
  {
    label: "Question 2 of 4 · Your core offer",
    pct: 50,
    title: "What is the single offer you want this page to convert?",
    sub: "One page converts best when every section supports one clear decision.",
    options: [
      {
        id: "coaching",
        title: "1-on-1 Coaching or Retainer",
        desc: "High-trust advisory where qualified calls matter most.",
        key: "1",
      },
      {
        id: "cohort",
        title: "Cohort or Flagship Course",
        desc: "Self-paced or live program with clear enrollment dates.",
        key: "2",
      },
      {
        id: "service",
        title: "Local or Studio Service",
        desc: "Consultations, audits, or bookings for a focused service.",
        key: "3",
      },
      {
        id: "catalog",
        title: "Multi-Product Store",
        desc: "Selling dozens of SKUs that need filtering and a shopping cart.",
        key: "4",
        notFit: true,
        notFitHeadline: "An e-commerce storefront will serve your catalog better.",
        notFitBody:
          "Monoversal Hub specializes in turning warm intent into one high-trust decision. Stores with multiple SKUs, variants, and cart flows need a dedicated storefront platform.",
        notFitSteps: [
          "Use Shopify or a focused storefront template for collection browsing and cart management.",
          "If you launch one flagship course, bundle, or service alongside your store, come back for a dedicated offer page.",
        ],
      },
    ],
  },
  {
    label: "Question 3 of 4 · Current destination",
    pct: 75,
    title: "Where do you send interested prospects today?",
    sub: "Identify where high-intent viewers are dropping off before they book.",
    options: [
      {
        id: "linktree",
        title: "Link-in-Bio Menu",
        desc: "A stack of 5–10 equal buttons with no context.",
        key: "1",
      },
      {
        id: "website",
        title: "Multi-Page Website",
        desc: "Full site with nav tabs, blog posts, and about pages.",
        key: "2",
      },
      {
        id: "calendar",
        title: "Raw Calendar / Form Link",
        desc: "Sending people straight to a cold booking form.",
        key: "3",
      },
      {
        id: "none",
        title: "No Public Offer Yet",
        desc: "Still shaping what to sell and who it is built for.",
        key: "4",
        notFit: true,
        notFitHeadline: "Validate your offer manually before spending on a build.",
        notFitBody:
          "A focused page multiplies clarity you already have—it can’t replace early customer conversations. Shipping a custom page too early wastes your sprint fee.",
        notFitSteps: [
          "Write down the single outcome, timeline, and price for one pilot offer.",
          "Book your first 3–5 clients directly via DMs, email, or a simple Calendly link.",
          "Come back once you have real buyer phrasing and 2–3 outcomes to feature on your page.",
        ],
      },
    ],
  },
  {
    label: "Question 4 of 4 · Launch window",
    pct: 100,
    title: "When do you want your conversion page live?",
    sub: "We run focused 14-day sprints with a 30-day material defect warranty.",
    options: [
      {
        id: "now",
        title: "Within the Next 2 Weeks",
        desc: "Ready to kick off Discovery and launch in 14 days.",
        key: "1",
      },
      {
        id: "month",
        title: "This Month",
        desc: "Wrapping up a launch or video series before starting.",
        key: "2",
      },
      {
        id: "quarter",
        title: "Next Quarter",
        desc: "Planning ahead for an upcoming cohort or offer.",
        key: "3",
      },
      {
        id: "later",
        title: "Just Browsing",
        desc: "Exploring how a single-offer page works for now.",
        key: "4",
        notFit: true,
        notFitHeadline: "No rush—take a look at how the 14-day sprint works first.",
        notFitBody:
          "There’s no need to book a Discovery call before you have a launch window in mind. Bookmark How It Works and come back whenever you’re ready to replace your current link setup.",
        notFitSteps: [
          "Explore the Page Anatomy Inspector on How It Works to compare a single-offer page with a link menu.",
          "Review our fixed-fee scope so you know exactly what is included when timing lines up.",
        ],
      },
    ],
  },
];

export const TRAFFIC_MAP: Record<string, string> = {
  youtube: "YouTube & video viewers",
  newsletter: "Newsletter & podcast readers",
  local: "Local search & referrals",
  cold: "Cold paid ads only",
};

export const OFFER_MAP: Record<string, string> = {
  coaching: "1-on-1 Coaching / Retainer",
  cohort: "Cohort / Flagship Course",
  service: "Local / Studio Service",
  catalog: "Multi-product store",
};

export const LEAK_MAP: Record<string, string> = {
  linktree: "replacing your link-in-bio menu",
  website: "cutting extra navigation tabs",
  calendar: "warming up visitors before the calendar",
  tally: "warming up visitors before the calendar",
  none: "no public offer yet",
};

export const TIME_MAP: Record<string, string> = {
  now: "14-day sprint starting this week",
  month: "14-day sprint this month",
  quarter: "Upcoming quarter sprint",
  later: "Just browsing",
};
