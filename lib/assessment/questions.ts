import type { StepId } from "@/types/assessment";

export interface Option {
  value: string;
  label: string;
  helper?: string;
}

export interface StepConfig {
  id: StepId;
  title: (name?: string) => string;
  subtitle?: string;
  options?: Option[];
  type: "text" | "single" | "reflection" | "contact";
  autoAdvance?: boolean;
}

export const STEPS: StepConfig[] = [
  {
    id: "name",
    type: "text",
    title: () => "What should we call you?",
    subtitle: "Your result will speak to you by name.",
  },
  {
    id: "business_type",
    type: "single",
    autoAdvance: true,
    title: (name) =>
      name ? `${name}, what kind of work do you do?` : "What kind of work do you do?",
    options: [
      { value: "Coach or consultant", label: "I coach or advise people" },
      { value: "Course or education creator", label: "I create courses or teach" },
      { value: "Local service provider", label: "I run a local service (stylist, photographer, technician, etc.)" },
      { value: "Creative or maker", label: "I make or design things" },
      { value: "Product seller", label: "I sell products" },
      { value: "Other", label: "Something else" },
    ],
  },
  {
    id: "traffic_source",
    type: "single",
    autoAdvance: true,
    title: () => "Where do most people first notice you?",
    options: [
      { value: "YouTube", label: "YouTube" },
      { value: "Email list", label: "My email list" },
      { value: "Paid ads", label: "Ads I run" },
      { value: "Social media", label: "Social media" },
      { value: "Google search", label: "Google search" },
      { value: "Referrals", label: "Someone recommends me" },
      { value: "Offline or walk-ins", label: "In person or walk-ins" },
    ],
  },
  {
    id: "conversion_path",
    type: "single",
    autoAdvance: true,
    title: () => "When someone is interested, what usually happens next?",
    options: [
      { value: "They message or DM me", label: "They message or DM me" },
      { value: "They book a time", label: "They try to book a time" },
      { value: "They buy online", label: "They buy online" },
      { value: "They apply or fill a form", label: "They fill in a form or apply" },
      { value: "They call or visit", label: "They call or show up" },
      { value: "It's not clear yet", label: "It's not clear yet" },
    ],
  },
  {
    id: "landing_place",
    type: "single",
    autoAdvance: true,
    title: () => "After they find you, where do you usually send them?",
    options: [
      { value: "Link-in-bio", label: "A link-in-bio page" },
      { value: "WhatsApp or DMs", label: "WhatsApp or DMs" },
      { value: "Google Form", label: "A Google Form" },
      { value: "Existing website", label: "My website" },
      { value: "Marketplace or social shop", label: "A shop or marketplace" },
      { value: "Nowhere yet", label: "Nowhere specific yet" },
    ],
  },
  {
    id: "biggest_problem",
    type: "single",
    autoAdvance: true,
    title: () => "What feels hardest right now?",
    options: [
      { value: "Not enough enquiries", label: "Not enough people reaching out" },
      {
        value: "People don't trust or understand my offer",
        label: "People don't fully get what I offer",
      },
      {
        value: "I lose people in DMs",
        label: "Conversations start in DMs then go quiet",
      },
      {
        value: "I can't take bookings or payments",
        label: "It's hard for people to book or pay",
      },
      {
        value: "I need to show my work",
        label: "I need a better way to show my work",
      },
      { value: "Manual work needs a system", label: "Too much is still manual" },
      {
        value: "My site is outdated or broken",
        label: "My current site feels outdated or broken",
      },
    ],
  },
  {
    id: "reflection",
    type: "reflection",
    title: (name) =>
      name ? `${name}, you’re in the right place.` : "You’re in the right place.",
    subtitle:
      "A polished page does not automatically close the gap. A clear path — built around how you actually work — is what does.",
  },
  {
    id: "contact",
    type: "contact",
    title: () => "How can we reach you about what we find?",
    subtitle: "Optional. Only used to follow up on this.",
  },
];

export const TOTAL_STEPS = STEPS.length;

/** Intro copy used on the opening screen */
export const INTRO = {
  headline: "You already know what you offer.",
  body: "The hard part is the gap between “I’m interested” and “yes.”",
  detail:
    "Answer a few short questions. You’ll see exactly where things usually stall — and what would close the gap.",
  note: "No pitch. Just clarity.",
};
