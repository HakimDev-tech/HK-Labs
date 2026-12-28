export type ProjectTheme = "ember" | "slate" | "ledger" | "neat" | "alder";
export type ProjectFilter = "Web Design" | "Interactive UI" | "Web Apps";

export type Project = {
  slug: string;
  number: string;
  name: string;
  sector: string;
  category: string;
  filters: ProjectFilter[];
  descriptor: string;
  summary: string;
  challenge: string;
  approach: string;
  objective: string;
  direction: string;
  palette: [string, string, string];
  display: ProjectTheme;
  features: string[];
  stack: string[];
  next: string;
};

export const projects: Project[] = [
  {
    slug: "emberline-mechanical",
    number: "01",
    name: "Emberline Mechanical",
    sector: "HVAC & Climate Systems",
    category: "Service Website & Request Flow",
    filters: ["Web Design", "Interactive UI"],
    descriptor: "Comfort, engineered.",
    summary:
      "A high-utility digital experience for a residential and commercial heating and cooling specialist, designed for instant clarity under pressure.",
    challenge:
      "Homeowners and facility managers facing a breakdown need to confirm service coverage, diagnose the right team, and initiate a request in seconds.",
    approach:
      "Replace dense service tables with intent-driven navigation, clear system status indicators, and a guided two-step enquiry flow that never implies fake live availability.",
    objective:
      "Make service evaluation immediate and turn urgent visits into structured, actionable service requests.",
    direction:
      "Deep graphite precision, luminous cobalt & thermal amber signal states, responsive telemetry interface language.",
    palette: ["#0B101A", "#2F6BFF", "#F59E0B"],
    display: "ember",
    features: [
      "Heating, cooling & maintenance architecture",
      "Maintenance plan comparison matrix",
      "Service-area lookup structure",
      "Multi-step guided estimate flow",
      "Urgent dispatch contact hierarchy",
    ],
    stack: ["Next.js", "TypeScript", "Interactive Flow"],
    next: "slate-shore-roofing",
  },
  {
    slug: "slate-shore-roofing",
    number: "02",
    name: "Slate & Shore Roofing",
    sector: "Exterior Craft & Roofing",
    category: "Portfolio & Finish Comparison",
    filters: ["Web Design", "Interactive UI"],
    descriptor: "Built to weather time.",
    summary:
      "A tactile portfolio and inspection-request experience built around material finish comparison and calm structural storytelling.",
    challenge:
      "Roofing is a high-consideration investment. Buyers want to inspect material quality, texture differences, and real process discipline before scheduling a site visit.",
    approach:
      "Combine atmospheric surface previews with an interactive before-and-after finish slider, clear specification metadata, and a low-friction inspection brief.",
    objective:
      "Establish immediate visual trust and prepare property owners for a focused site assessment.",
    direction:
      "Storm-slate depth, brushed mineral grey, cool coastal light highlights, tactile layered finish cards.",
    palette: ["#101820", "#5B7A8C", "#C29B6B"],
    display: "slate",
    features: [
      "Curated project archive layout",
      "Interactive before/after finish slider",
      "Material & durability reference cards",
      "Process & warranty transparency block",
      "Structured inspection enquiry flow",
    ],
    stack: ["Next.js", "Motion", "Comparison UI"],
    next: "ledger-and-loom",
  },
  {
    slug: "ledger-and-loom",
    number: "03",
    name: "Ledger & Loom",
    sector: "Advisory & Bookkeeping",
    category: "Client Intake & Workspace UI",
    filters: ["Web Apps", "Interactive UI"],
    descriptor: "Clarity in every figure.",
    summary:
      "A refined client-intake and workspace concept for a modern accounting practice focused on calm transparency and structured onboarding.",
    challenge:
      "Founders often hesitate to switch bookkeepers because engagement scopes feel opaque and onboarding feels messy.",
    approach:
      "Pair confident editorial typography with a live tabbed workspace preview demonstrating close status, document requests, and task progress using clearly labelled sample data.",
    objective:
      "Reduce onboarding uncertainty and make working together feel calm, organized, and predictable.",
    direction:
      "Midnight slate, ice-blue balance signals, crisp tabular numerals, minimalist fintech product craft.",
    palette: ["#0C121D", "#3B82F6", "#94A3B8"],
    display: "ledger",
    features: [
      "Engagement tier & scope clarity",
      "Guided client qualification path",
      "Structured onboarding checklist",
      "Interactive tabbed workspace preview",
      "Document & close status tracking UI",
    ],
    stack: ["Next.js", "TypeScript", "Stateful UI"],
    next: "neatline-commercial",
  },
  {
    slug: "neatline-commercial",
    number: "04",
    name: "Neatline Commercial",
    sector: "Commercial Facilities",
    category: "Scope & Estimate App",
    filters: ["Web Apps", "Interactive UI"],
    descriptor: "Operations, refined.",
    summary:
      "A practical scoping tool and quote-request journey tailored for multi-site commercial cleaning and facilities teams.",
    challenge:
      "Generic contact forms miss square footage, cadence, and facility constraints—causing slow back-and-forth before a useful estimate can be shared.",
    approach:
      "Turn operational inputs into an interactive estimator widget that previews an illustrative per-visit range and summarizes the site brief cleanly.",
    objective:
      "Capture high-signal scope requirements up front so facilities teams receive sharper initial responses.",
    direction:
      "Dark carbon grid clarity, electric teal-cyan status ticks, modular SaaS-grade utility without clutter.",
    palette: ["#0A151B", "#0EA5E9", "#22D3EE"],
    display: "neat",
    features: [
      "Floor area & schedule slider controls",
      "Frequency & service tier selectors",
      "Live illustrative range calculation",
      "Structured brief summary preview",
      "Clear non-binding quote disclosures",
    ],
    stack: ["React", "TypeScript", "Live Calculations"],
    next: "alder-dental-studio",
  },
  {
    slug: "alder-dental-studio",
    number: "05",
    name: "Alder Dental Studio",
    sector: "Modern Healthcare",
    category: "Patient Experience & Booking",
    filters: ["Web Design", "Interactive UI"],
    descriptor: "Care, thoughtfully paced.",
    summary:
      "A serene, contemporary dental studio website concept pairing plain-language treatments with a gentle appointment-window request flow.",
    challenge:
      "Healthcare websites often oscillate between sterile clinical clutter and overly loud marketing. Patients need warmth, clarity, and low-friction scheduling.",
    approach:
      "Use soft pearl-to-slate contrast, calm spacing, scannable treatment summaries, and an appointment-window selector that intentionally collects zero medical records.",
    objective:
      "Lower anxiety before a first visit and streamline how prospective patients express preferred visit times.",
    direction:
      "Soft slate charcoal, cool mist silver, calm sky-blue clinical accent, spacious human-centered rhythm.",
    palette: ["#111923", "#60A5FA", "#E2E8F0"],
    display: "alder",
    features: [
      "Plain-language treatment index",
      "Calm practice & hours presentation",
      "Interactive time-window selector",
      "Accessible contrast & touch targets",
      "Privacy-first enquiry flow pattern",
    ],
    stack: ["Next.js", "WCAG 2.2 AA", "Motion"],
    next: "emberline-mechanical",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
