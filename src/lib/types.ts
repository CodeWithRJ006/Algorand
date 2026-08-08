export type DeckThemeId =
  | "cyberpunk-obsidian"
  | "executive-slate"
  | "clean-studio"
  | "sunset-venture"
  | "deep-forest";

export interface DeckTheme {
  id: DeckThemeId;
  label: string;
  emoji: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  border: string;
  isLight: boolean;
}

export const DECK_THEMES: Record<DeckThemeId, DeckTheme> = {
  "cyberpunk-obsidian": {
    id: "cyberpunk-obsidian",
    label: "Cyberpunk Obsidian",
    emoji: "⚡",
    bg: "#0d0d14",
    surface: "#141420",
    text: "#e2e8ff",
    muted: "#8892b0",
    accent: "#7aa2f7",
    accentSoft: "#1a1f35",
    border: "#1f2335",
    isLight: false,
  },
  "executive-slate": {
    id: "executive-slate",
    label: "Executive Slate",
    emoji: "🏛️",
    bg: "#0f172a",
    surface: "#1e293b",
    text: "#f1f5f9",
    muted: "#94a3b8",
    accent: "#38bdf8",
    accentSoft: "#1e293b",
    border: "#334155",
    isLight: false,
  },
  "clean-studio": {
    id: "clean-studio",
    label: "Clean Studio",
    emoji: "✦",
    bg: "#fafaf9",
    surface: "#ffffff",
    text: "#1c1917",
    muted: "#78716c",
    accent: "#0ea5e9",
    accentSoft: "#e0f2fe",
    border: "#e7e5e4",
    isLight: true,
  },
  "sunset-venture": {
    id: "sunset-venture",
    label: "Sunset Venture",
    emoji: "🌅",
    bg: "#1a0a1e",
    surface: "#2a1030",
    text: "#fdf4ff",
    muted: "#c084fc",
    accent: "#fb923c",
    accentSoft: "#2d1042",
    border: "#4c1d95",
    isLight: false,
  },
  "deep-forest": {
    id: "deep-forest",
    label: "Deep Forest",
    emoji: "🌲",
    bg: "#0a1a0f",
    surface: "#0f2318",
    text: "#f0fdf4",
    muted: "#86efac",
    accent: "#4ade80",
    accentSoft: "#14532d",
    border: "#166534",
    isLight: false,
  },
};

export interface CoverSlide {
  type: "cover";
  companyName: string;
  tagline: string;
  description: string;
  founders: string;
  contact: string;
  logoPlaceholder: string;
  imageUrl?: string;
}

export interface VisionSlide {
  type: "vision";
  headline: string;
  body: string;
}

export interface ProblemSlide {
  type: "problem";
  headline: string;
  painPoints: [string, string, string];
  impact: string;
}

export interface ExistingSolutionsSlide {
  type: "existing-solutions";
  headline: string;
  rows: { solution: string; limitation: string }[];
}

export interface OurSolutionSlide {
  type: "our-solution";
  headline: string;
  steps: string[];
}

export interface ProductDemoSlide {
  type: "product-demo";
  headline: string;
  workflow: string[];
  screenshotNote: string;
  imageUrl?: string;
}

export interface TechnologySlide {
  type: "technology";
  headline: string;
  stack: {
    frontend: string;
    backend: string;
    ai: string;
    database: string;
    apis: string;
  };
  architectureNote: string;
}

export interface MarketSlide {
  type: "market";
  headline: string;
  tam: string;
  sam: string;
  som: string;
  tamValue: number;
  samValue: number;
  somValue: number;
}

export interface BusinessModelSlide {
  type: "business-model";
  headline: string;
  streams: { name: string; detail: string }[];
}

export interface CompetitionSlide {
  type: "competition";
  headline: string;
  features: string[];
  us: string[];
  competitorA: string[];
  competitorB: string[];
  competitorAName: string;
  competitorBName: string;
}

export interface GtmSlide {
  type: "gtm";
  headline: string;
  funnel: string[];
}

export interface TractionSlide {
  type: "traction";
  headline: string;
  items: string[];
}

export interface RoadmapSlide {
  type: "roadmap";
  headline: string;
  milestones: { phase: string; detail: string }[];
}

export interface TeamSlide {
  type: "team";
  headline: string;
  members: {
    name: string;
    role: string;
    experience: string;
    skills: string;
    imageUrl?: string;
  }[];
}

export interface AskSlide {
  type: "ask";
  headline: string;
  amount: string;
  breakdown: { label: string; percent: number }[];
}

export type PitchSlide =
  | CoverSlide
  | VisionSlide
  | ProblemSlide
  | ExistingSolutionsSlide
  | OurSolutionSlide
  | ProductDemoSlide
  | TechnologySlide
  | MarketSlide
  | BusinessModelSlide
  | CompetitionSlide
  | GtmSlide
  | TractionSlide
  | RoadmapSlide
  | TeamSlide
  | AskSlide;

export const SLIDE_LABELS: Record<PitchSlide["type"], string> = {
  cover: "Cover",
  vision: "Vision",
  problem: "Problem",
  "existing-solutions": "Existing Solutions",
  "our-solution": "Our Solution",
  "product-demo": "Product Demo",
  technology: "Technology",
  market: "Market Opportunity",
  "business-model": "Business Model",
  competition: "Competition",
  gtm: "Go-To-Market",
  traction: "Traction",
  roadmap: "Roadmap",
  team: "Team",
  ask: "Investment Ask",
};

export interface PaymentRequiredPayload {
  status: 402;
  message: string;
  priceALGO: number;
  recipient: string;
}

export interface FullDeckResponse {
  unlocked: true;
  transactionId: string;
  slides: PitchSlide[];
  theme: DeckThemeId;
}

export interface OutlineResponse {
  projectName: string;
  slides: PitchSlide[];
}
