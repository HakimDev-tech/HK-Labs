export type ProjectTheme = "ember" | "slate" | "ledger" | "neat" | "alder";

export type Project = {
  slug: string;
  number: string;
  name: string;
  sector: string;
  category: string;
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
    sector: "HVAC / Mechanical Services",
    category: "Service Website & Request Flow",
    descriptor: "Comfort, engineered.",
    summary:
      "A service-first digital experience for a residential and commercial heating and cooling specialist.",
    challenge:
      "People searching for HVAC support need to confirm coverage, understand the right service, and take the next step quickly—often under time pressure.",
    approach:
      "Organize the architecture around service intent, clear diagnostic hierarchy, and a guided two-step request flow. Keep urgent contact paths prominent without implying fake live availability.",
    objective:
      "Make it straightforward for property owners and facility managers to evaluate capabilities and send a structured service or estimate enquiry.",
    direction:
      "Industrial precision, strong figure-ground contrast, schematic airflow geometry, and high-utility navigation.",
    palette: ["#222522", "#E6DFD2", "#B84426"],
    display: "ember",
    features: [
      "Heating and cooling service architecture",
      "Maintenance plan comparison matrix",
      "Service-area coverage directory",
      "Multi-step estimate request flow",
      "Urgent dispatch information hierarchy",
    ],
    stack: ["Next.js", "TypeScript", "Accessible forms"],
    next: "slate-shore-roofing",
  },
  {
    slug: "slate-shore-roofing",
    number: "02",
    name: "Slate & Shore Roofing",
    sector: "Architectural Roofing",
    category: "Editorial Portfolio & Comparison",
    descriptor: "Built to weather time.",
    summary:
      "An architectural portfolio and inspection-request experience for a specialist roofing contractor.",
    challenge:
      "Roofing is a high-trust, considered investment. Property owners need material literacy, structural context, and disciplined project presentation before requesting an inspection.",
    approach:
      "Lead with calm architectural proportions, completed-work framing, and material specifications—paired with an interactive before-and-after finish study and a low-friction inspection enquiry.",
    objective:
      "Elevate visual credibility through clear structural narratives and prepare property owners for a productive site inspection.",
    direction:
      "Material-focused architectural editorial: layered slate angles, brass flashing accents, generous negative space, and serif accents.",
    palette: ["#24332E", "#D9D4C9", "#9A7C59"],
    display: "slate",
    features: [
      "Editorial project archive",
      "Interactive before-and-after finish slider",
      "Individual roof system case studies",
      "Material & weathering reference guide",
      "Structured inspection request flow",
    ],
    stack: ["Next.js", "Responsive grids", "Interactive comparison"],
    next: "ledger-and-loom",
  },
  {
    slug: "ledger-and-loom",
    number: "03",
    name: "Ledger & Loom",
    sector: "Accounting & Bookkeeping",
    category: "Client Intake & Workspace UI",
    descriptor: "Clarity in every number.",
    summary:
      "A discreet client-intake and service-discovery experience for a modern bookkeeping practice.",
    challenge:
      "Prospective clients often struggle to match their business stage to the right bookkeeping tier or understand what happens after they make contact.",
    approach:
      "Replace dense jargon with crisp typographic hierarchy, scannable engagement options, and an illustrative client workspace preview using clearly labelled fictional data.",
    objective:
      "Set calm, transparent expectations early and make the move from enquiry to structured onboarding feel orderly.",
    direction:
      "Refined financial editorial: ruled ledger grids, hairline borders, measured serif headings, and muted bronze indicators.",
    palette: ["#24302B", "#ECE8DF", "#8C6849"],
    display: "ledger",
    features: [
      "Engagement tier & scope matrix",
      "Guided client qualification path",
      "Structured onboarding checklist",
      "Illustrative client workspace preview",
      "Document & task status indicators",
    ],
    stack: ["Next.js", "TypeScript", "Typed demo state"],
    next: "neatline-commercial",
  },
  {
    slug: "neatline-commercial",
    number: "04",
    name: "Neatline Commercial",
    sector: "Commercial Cleaning & Facilities",
    category: "Interactive Scope Estimator",
    descriptor: "A clearer standard of order.",
    summary:
      "A practical quote-request journey for a commercial cleaning and facilities partner.",
    challenge:
      "Commercial cleaning scope varies sharply by floor area, schedule, and facility type. Generic contact forms miss the variables teams need to reply with substance.",
    approach:
      "Translate operational parameters into an interactive brief builder and transparent summary. All displayed figures are explicitly framed as illustrative estimates, not binding quotes.",
    objective:
      "Help facilities managers describe recurring site needs cleanly and reduce back-and-forth during initial scoping.",
    direction:
      "Operational clarity: isometric floorplan geometry, modular grid discipline, crisp dark pine surfaces, and functional status highlights.",
    palette: ["#153831", "#EDF1E8", "#658429"],
    display: "neat",
    features: [
      "Property type & zone selector",
      "Floor area & frequency controls",
      "Optional add-on scope builder",
      "Illustrative per-visit range readout",
      "Structured brief summary state",
    ],
    stack: ["React", "TypeScript", "Live calculations"],
    next: "alder-dental-studio",
  },
  {
    slug: "alder-dental-studio",
    number: "05",
    name: "Alder Dental Studio",
    sector: "Modern Dental Care",
    category: "Healthcare Experience & Booking Flow",
    descriptor: "Care, made considered.",
    summary:
      "A calm, accessible practice website concept focused on plain-language treatments and appointment requests.",
    challenge:
      "Dental websites frequently feel cold or cluttered. Patients need clear treatment context, practical visit details, and a reassuring way to start an appointment request.",
    approach:
      "Pair quiet architectural warmth with plain-language treatment summaries, structured opening details, and a gentle window-preference flow that intentionally collects no medical records.",
    objective:
      "Reduce navigation friction for new patients and establish a calm, trustworthy tone before the first visit.",
    direction:
      "Warm clinical minimalism: soft arched geometry, generous breathing room, refined italic serif titles, and muted terracotta-clay accents.",
    palette: ["#3B4B43", "#ECE5DA", "#9E6449"],
    display: "alder",
    features: [
      "Plain-language treatment index",
      "Structured practice & hours guide",
      "Calm appointment-window selector",
      "Accessible patient FAQ layout",
      "Zero-medical-data enquiry pattern",
    ],
    stack: ["Next.js", "WCAG AA patterns", "Responsive layout"],
    next: "emberline-mechanical",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
