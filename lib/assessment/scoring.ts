import type {
  AssessmentAnswers,
  Scores,
  NeedType,
  Verdict,
  WeakestArea,
  DiagnosisBlock,
} from "@/types/assessment";

/** Offer score /35 */
function scoreOffer(a: AssessmentAnswers): number {
  let s = 0;
  if (a.business_type && a.business_type !== "Other") s += 10;
  if (a.conversion_path && a.conversion_path !== "It's not clear yet") s += 15;
  if (a.biggest_problem !== "People don't trust or understand my offer") s += 10;
  return Math.min(35, s);
}

/** Traffic score /25 */
function scoreTraffic(a: AssessmentAnswers): number {
  const map: Record<string, number> = {
    YouTube: 20,
    "Email list": 22,
    "Paid ads": 18,
    "Social media": 15,
    "Google search": 18,
    Referrals: 20,
    "Offline or walk-ins": 12,
  };
  return map[a.traffic_source] ?? 8;
}

/** Path score /25 */
function scorePath(a: AssessmentAnswers): number {
  let s = 0;
  if (a.conversion_path === "They book a time" || a.conversion_path === "They buy online") s += 12;
  else if (a.conversion_path === "They apply or fill a form") s += 10;
  else if (a.conversion_path === "They message or DM me" || a.conversion_path === "They call or visit") s += 6;
  else s += 2;

  if (a.landing_place === "Existing website") s += 10;
  else if (a.landing_place === "Google Form" || a.landing_place === "Marketplace or social shop") s += 7;
  else if (a.landing_place === "Link-in-bio" || a.landing_place === "WhatsApp or DMs") s += 4;
  else s += 1;

  return Math.min(25, s);
}

/** Assets score /15 */
function scoreAssets(a: AssessmentAnswers): number {
  // Lightweight proxy until we add explicit asset questions
  if (a.landing_place === "Existing website") return 12;
  if (a.landing_place === "Marketplace or social shop") return 9;
  if (a.landing_place === "Link-in-bio") return 6;
  return 4;
}

/** First-match-wins need type routing */
export function resolveNeedType(a: AssessmentAnswers): NeedType {
  if (
    a.biggest_problem === "My site is outdated or broken" &&
    a.landing_place === "Existing website"
  ) {
    return "Maintenance";
  }
  if (a.business_type === "Product seller" || a.conversion_path === "They buy online") {
    return "Store";
  }
  if (
    a.conversion_path === "They book a time" ||
    a.biggest_problem === "I can't take bookings or payments"
  ) {
    return "Booking";
  }
  if (a.biggest_problem === "Manual work needs a system") {
    return "Custom App";
  }
  if (a.biggest_problem === "I need to show my work") {
    return "Portfolio";
  }
  // Not yet before Business Site fallback
  if (a.conversion_path === "It's not clear yet" && a.business_type === "Other") {
    return "Not yet";
  }
  if (
    a.business_type === "Coach or consultant" ||
    a.business_type === "Course or education creator"
  ) {
    return "Landing Page";
  }
  return "Business Site";
}

export function calculateScores(a: AssessmentAnswers): Scores {
  const offer = scoreOffer(a);
  const traffic = scoreTraffic(a);
  const path = scorePath(a);
  const assets = scoreAssets(a);
  const total = offer + traffic + path + assets;

  const areas: { key: WeakestArea; value: number; max: number }[] = [
    { key: "Offer", value: offer, max: 35 },
    { key: "Traffic", value: traffic, max: 25 },
    { key: "Path", value: path, max: 25 },
    { key: "Assets", value: assets, max: 15 },
  ];

  // Weakest by lowest percentage; tie-break order Offer > Traffic > Path > Assets
  areas.sort((x, y) => {
    const px = x.value / x.max;
    const py = y.value / y.max;
    if (px !== py) return px - py;
    const order: WeakestArea[] = ["Offer", "Traffic", "Path", "Assets"];
    return order.indexOf(x.key) - order.indexOf(y.key);
  });

  const weakest = areas[0].key;
  const need_type = resolveNeedType(a);

  let verdict: Verdict = "Ready";
  if (total < 45 || need_type === "Not yet") verdict = "Not yet";
  else if (total < 70) verdict = "Almost";

  return { offer, traffic, path, assets, total, weakest, need_type, verdict };
}

export const DIAGNOSIS: Record<NeedType, DiagnosisBlock> = {
  "Landing Page": {
    costing:
      "Interest shows up. Then people land on a list of links or a page that explains everything and asks for nothing. The conversation never quite starts.",
    why: "There is no single place built around one clear offer and one next step. Attention arrives and has nowhere focused to go.",
    fix: "One clear page that answers the real questions, shows proof, and guides people to a single action.",
    wont: "It will not fix low attention or an offer that is still fuzzy. Those sit further up the path.",
  },
  "Business Site": {
    costing:
      "People find you, then struggle to quickly understand what you do or how to work with you. Some leave before they ask.",
    why: "What exists today is incomplete, outdated, or trying to do too many jobs at once.",
    fix: "A clear home for your work that presents the offer, builds trust, and makes the next step obvious.",
    wont: "It will not invent demand or replace a missing offer. It multiplies what is already there.",
  },
  Booking: {
    costing:
      "Interested people have to chase you to find a time. Some never do. The path from “I want this” to a confirmed slot stays messy.",
    why: "There is no simple, public way for the right people to book without back-and-forth.",
    fix: "A clear booking path so the right people can schedule without friction.",
    wont: "It will not help if people still do not understand what they are booking. Clarity of offer comes first.",
  },
  Store: {
    costing:
      "Buyers leave because the path from interest to payment is unclear or missing. The yes never quite lands.",
    why: "Products are not presented in a focused flow that makes buying feel simple.",
    fix: "A clean product page or shop with clear pricing and an obvious way to pay.",
    wont: "It will not create demand that is not there. It only makes an existing offer easy to buy.",
  },
  Portfolio: {
    costing:
      "Your work is spread across several places. A potential client cannot see the full picture in one view, so trust stays thin.",
    why: "Nothing gathers your best work with context and a clear way to reach you.",
    fix: "One focused place that shows your strongest work, short context, and one way to contact you.",
    wont: "It will not replace experience or skill. It only makes what you already do easier to judge.",
  },
  "Custom App": {
    costing:
      "Too much still depends on your memory and manual steps. As things grow, the process gets harder to run and harder to hand off.",
    why: "The workflow is not yet in one system that others can follow without you.",
    fix: "A purpose-built system for how you actually work, scoped in clear steps after we understand the process.",
    wont: "It will not help if the process itself is not defined yet. That discovery comes first.",
  },
  Maintenance: {
    costing:
      "Small issues pile up until a visitor notices before you do. Trust erodes quietly.",
    why: "Nobody is assigned to check, update, and keep things steady behind the scenes.",
    fix: "A simple ongoing care plan — updates, monitoring, and small fixes — so the presence stays reliable.",
    wont: "It will not fix a site that needs a full rethink. That is a different conversation.",
  },
  "Not yet": {
    costing:
      "Building something new right now would solve the wrong problem. Time and money would go into a page or tool while the real gap is still further up the path.",
    why: "The path from interest to yes is still unclear. Until one offer and one main way people find you are solid, anything new sits on shaky ground.",
    fix: "Get one offer clear in a single sentence (who it is for, what they get, what they do next) and pick one channel to show up on consistently for the next stretch. That creates the foundation a build can actually use.",
    wont: "A new website, booking setup, or custom tool before those basics are in place.",
  },
};

export const WEAKEST_ACTIONS: Record<WeakestArea, string> = {
  Offer:
    "Write your offer as one sentence: who it is for, what they get, and what they do next.",
  Traffic:
    "Pick one place people already notice you and show up there consistently before you build anything new.",
  Path: "Map the exact steps from “they find you” to “they say yes” and remove one place where it gets messy.",
  Assets:
    "Gather your words, photos, and logo in one place. Having them ready shortens everything that comes next.",
};

/** Human labels for the four areas (never show internal names alone) */
export const AREA_LABELS: Record<WeakestArea, string> = {
  Offer: "How clear the offer is",
  Traffic: "How people find you",
  Path: "The path from interest to yes",
  Assets: "What you have ready to show",
};
