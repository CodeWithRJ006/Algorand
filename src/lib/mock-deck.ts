import type { OutlineResponse, PitchSlide } from "./types";

export const ALGORAND_TESTNET_WALLET =
  "ALGORANDTESTNETX402REPO2PITCH7HACKATHONWALLETADDR";

export function buildMockDeck(seed = "Repo2Pitch"): PitchSlide[] {
  const name = seed.trim().slice(0, 48) || "Repo2Pitch";
  
  const tamVal = Math.floor(Math.random() * 50) + 100;
  const samVal = Math.floor(tamVal * (Math.random() * 0.4 + 0.2));
  const somVal = Math.floor(samVal * (Math.random() * 0.3 + 0.1));

  const dev = Math.floor(Math.random() * 20) + 30;
  const mkt = Math.floor(Math.random() * 20) + 20;
  const hire = Math.floor(Math.random() * 15) + 10;
  const ops = 100 - dev - mkt - hire;

  return [
    {
      type: "cover",
      companyName: name,
      tagline: "Docs to decks in one click",
      description:
        "Turn technical documentation into investor-ready pitch decks with an Algorand x402 payment gate.",
      founders: "Founding team · Product & Protocol",
      contact: "hello@repo2pitch.dev",
      logoPlaceholder: "LOGO",
      imageUrl: `https://picsum.photos/400/400?random=${Math.floor(Math.random() * 1000)}`,
    },
    {
      type: "vision",
      headline: "What future are you trying to create?",
      body: `A world where every technical founder can ship a boardroom-ready narrative in minutes — monetized fairly through HTTP 402 micropayments on Algorand.`,
    },
    {
      type: "problem",
      headline: "Brilliant code. Invisible story.",
      painPoints: [
        "Engineers ship READMEs; investors need vision, market, and traction.",
        "Manual deck creation burns days of founder focus.",
        "Generic AI decks lack editable structure and export fidelity.",
      ],
      impact: "Founders lose fundraising momentum and dilute product time.",
    },
    {
      type: "existing-solutions",
      headline: "Existing solutions fall short",
      rows: [
        {
          solution: "Manual PowerPoint",
          limitation: "Slow, inconsistent, not data-driven",
        },
        {
          solution: "Generic AI chat",
          limitation: "No slide schema, weak export, no paywall",
        },
        {
          solution: "Agency decks",
          limitation: "Expensive, slow turnaround",
        },
      ],
    },
    {
      type: "our-solution",
      headline: "Our solution",
      steps: [
        "Upload docs, GitHub URL, or architecture images",
        "AI engine maps content to a strict 15-slide schema",
        "Customize theme & copy in a live studio",
        "Export a polished .pptx — gated by x402 (1 ALGO)",
      ],
    },
    {
      type: "product-demo",
      headline: "Product demo",
      workflow: [
        "Multi-input workspace",
        "Teaser slides 1–3 free",
        "x402 unlock for full deck",
        "Customizer + PPTX download",
      ],
      screenshotNote: "Screenshot / product UI placeholder",
      imageUrl: `https://picsum.photos/800/450?random=${Math.floor(Math.random() * 1000)}`,
    },
    {
      type: "technology",
      headline: "Technology",
      stack: {
        frontend: "Next.js App Router · Tailwind · Framer Motion",
        backend: "Next.js Route Handlers · x402 gate",
        ai: "Outline generation (mocked) · AI rewrite",
        database: "Session / client state (extensible)",
        apis: "Algorand TestNet · pptxgenjs export",
      },
      architectureNote: "Architecture diagram placeholder",
      imageUrl: `https://picsum.photos/800/450?random=${Math.floor(Math.random() * 1000)}`,
    },
    {
      type: "market",
      headline: "Market opportunity",
      tam: `$${tamVal}B · Creator & founder tooling`,
      sam: `$${samVal}B · Pitch / fundraising software`,
      som: `$${somVal}M · AI deck generation (near-term)`,
      tamValue: tamVal,
      samValue: samVal,
      somValue: somVal,
    },
    {
      type: "business-model",
      headline: "Business model",
      streams: [
        { name: "Subscriptions", detail: "Pro seats for startups & studios" },
        { name: "Enterprise", detail: "SSO, brand kits, team templates" },
        { name: "API Usage", detail: "x402 micropayments per full deck" },
      ],
    },
    {
      type: "competition",
      headline: "Competition",
      features: ["15-slide schema", "Live customizer", "PPTX export", "x402 paywall"],
      us: ["Yes", "Yes", "Yes", "Yes"],
      competitorA: ["Partial", "No", "Yes", "No"],
      competitorB: ["No", "Limited", "PDF only", "No"],
      competitorAName: "Deckly",
      competitorBName: "PitchBot",
    },
    {
      type: "gtm",
      headline: "Go-to-market",
      funnel: ["Developers", "Hackathons", "Startups", "Enterprise"],
    },
    {
      type: "traction",
      headline: "Traction",
      items: [
        "MVP workspace shipped with multi-input ingestion",
        "x402 payment gate proven on Algorand TestNet flow",
        "Prototype PPTX export with themeable templates",
        "User testing plan: founders + hackathon judges",
      ],
    },
    {
      type: "roadmap",
      headline: "Roadmap",
      milestones: [
        { phase: "Q1", detail: "Beta · wallet connect · verified ALGO receipts" },
        { phase: "Launch", detail: "Public release · template marketplace" },
        { phase: "Scale", detail: "Enterprise brand kits · team workspaces" },
        { phase: "Global", detail: "Multi-chain settlement · API partners" },
      ],
    },
    {
      type: "team",
      headline: "Team",
      members: [
        {
          name: "Alex Chen",
          role: "CEO / Product",
          experience: "Ex-Stripe · 2 exits",
          skills: "Growth · Narrative · GTM",
          imageUrl: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`,
        },
        {
          name: "Jordan Lee",
          role: "CTO",
          experience: "Protocol eng · Algorand",
          skills: "Distributed systems · x402",
          imageUrl: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`,
        },
        {
          name: "Sam Rivera",
          role: "Design",
          experience: "Linear / Vercel-style systems",
          skills: "UI · Motion · Brand",
          imageUrl: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`,
        },
      ],
    },
    {
      type: "ask",
      headline: "Investment ask",
      amount: "$1.2M seed",
      breakdown: [
        { label: "Development", percent: dev },
        { label: "Marketing", percent: mkt },
        { label: "Hiring", percent: hire },
        { label: "Ops & Legal", percent: ops },
      ],
    },
  ];
}

export function buildOutlineFromInput(raw: string): OutlineResponse {
  const firstLine =
    raw
      .split("\n")
      .map((l) => l.replace(/^#+\s*/, "").trim())
      .find((l) => l.length > 0) ?? "Repo2Pitch";

  const projectName = firstLine.replace(/^https?:\/\//, "").slice(0, 48);
  return {
    projectName,
    slides: buildMockDeck(projectName),
  };
}
