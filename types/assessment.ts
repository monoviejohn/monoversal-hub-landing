export type BusinessType =
  | "Coach or consultant"
  | "Course or education creator"
  | "Local service provider"
  | "Creative or maker"
  | "Product seller"
  | "Other";

export type TrafficSource =
  | "YouTube"
  | "Email list"
  | "Paid ads"
  | "Social media"
  | "Google search"
  | "Referrals"
  | "Offline or walk-ins";

export type ConversionPath =
  | "They message or DM me"
  | "They book a time"
  | "They buy online"
  | "They apply or fill a form"
  | "They call or visit"
  | "It's not clear yet";

export type LandingPlace =
  | "Link-in-bio"
  | "WhatsApp or DMs"
  | "Google Form"
  | "Existing website"
  | "Marketplace or social shop"
  | "Nowhere yet";

export type BiggestProblem =
  | "Not enough enquiries"
  | "People don't trust or understand my offer"
  | "I lose people in DMs"
  | "I can't take bookings or payments"
  | "I need to show my work"
  | "Manual work needs a system"
  | "My site is outdated or broken";

export type NeedType =
  | "Landing Page"
  | "Business Site"
  | "Booking"
  | "Store"
  | "Portfolio"
  | "Custom App"
  | "Maintenance"
  | "Not yet";

export type Verdict = "Ready" | "Almost" | "Not yet";

export type WeakestArea = "Offer" | "Traffic" | "Path" | "Assets";

export interface AssessmentAnswers {
  name: string;
  business_type: BusinessType | "";
  traffic_source: TrafficSource | "";
  conversion_path: ConversionPath | "";
  landing_place: LandingPlace | "";
  biggest_problem: BiggestProblem | "";
  // optional contact
  email?: string;
  phone?: string;
  whatsapp?: string;
  consent?: boolean;
  website?: string; // honeypot
}

export interface Scores {
  offer: number;
  traffic: number;
  path: number;
  assets: number;
  total: number;
  weakest: WeakestArea;
  need_type: NeedType;
  verdict: Verdict;
}

export interface DiagnosisBlock {
  costing: string;
  why: string;
  fix: string;
  wont: string;
}

export type StepId =
  | "name"
  | "business_type"
  | "traffic_source"
  | "conversion_path"
  | "landing_place"
  | "biggest_problem"
  | "reflection"
  | "contact";
