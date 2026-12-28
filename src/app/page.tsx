import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";

const capabilities = [
  [
    "01",
    "Website design & development",
    "Structured, credible digital homes engineered around how business owners and buyers evaluate your offer.",
  ],
  [
    "02",
    "Website redesign",
    "A disciplined reset of architecture, typography, and frontend execution when an existing site holds the business back.",
  ],
  [
    "03",
    "Landing pages",
    "Focused, single-objective pages that sharpen positioning and remove friction from the primary enquiry action.",
  ],
  [
    "04",
    "Interactive web experiences",
    "Guided flows, estimators, comparison tools, and tailored UI built around practical customer decisions.",
  ],
  [
    "05",
    "Custom web applications",
    "Purpose-built interfaces and maintainable application foundations supporting operational workflows.",
  ],
  [
    "06",
    "Website maintenance",
    "Predictable technical care, dependency updates, accessibility checks, and incremental improvements after launch.",
  ],
];

const steps = [
  [
    "01",
    "Discovery",
    "Clarify the commercial context, audience, constraints, and what a useful outcome looks like.",
  ],
  [
    "02",
    "Scope",
    "Agree on deliverables, priorities, timeline, and written expectations before implementation begins.",
  ],
  [
    "03",
    "Design & build",
    "Establish the visual system, build responsive components, and keep technical decisions transparent.",
  ],
  [
    "04",
    "Review",
    "Share working previews and concise recorded walkthroughs. Refine directly against agreed scope.",
  ],
  [
    "05",
    "Delivery",
    "Launch cleanly with handover documentation and optional ongoing maintenance.",
  ],
];

export default function Home() {
  const [leadProject, ...otherProjects] = projects;

  return (
    <>
      <section className="page-wrap-wide hero">
        <div className="hero-top-rail">
          <div className="hero-kicker eyebrow">
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span>HK Labs — Independent digital studio</span>
          </div>
          <span className="eyebrow">Design · Engineering · Web systems</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              Websites engineered for <em>clarity</em> and lasting trust.
            </h1>
            <p className="hero-intro">
              HK Labs designs and builds contemporary websites, interactive
              experiences, and custom web applications for small and medium-sized
              businesses across the US and UK—combining editorial design
              intelligence with dependable frontend engineering.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/work">
                Explore selected work
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/contact">
                Discuss a project
              </Link>
            </div>
          </div>

          <aside className="hero-plate" aria-label="HK Labs design system diagram">
            <div className="hero-plate-head">
              <span className="eyebrow">Plate 01 / Studio architecture</span>
              <span className="mono-accent">Grid 12</span>
            </div>
            <div className="hero-plate-visual">
              <svg
                viewBox="0 0 420 260"
                className="hero-plate-svg"
                fill="none"
                role="img"
                aria-label="Modular Swiss layout grid representing design structure, hierarchy, and engineering precision"
              >
                <rect width="420" height="260" fill="#EAE6DC" />
                {/* 12-column hairline grid */}
                <g stroke="#CFCBC0" strokeWidth="1">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <line
                      key={i}
                      x1={20 + i * 63.3}
                      y1="16"
                      x2={20 + i * 63.3}
                      y2="244"
                    />
                  ))}
                  <line x1="20" y1="84" x2="400" y2="84" />
                  <line x1="20" y1="168" x2="400" y2="168" />
                </g>
                {/* Structural modules */}
                <rect x="20" y="16" width="253" height="68" fill="#181A17" />
                <rect x="273" y="16" width="127" height="68" fill="#B84426" />
                <rect x="20" y="96" width="190" height="148" fill="#FBF9F4" stroke="#9B968A" strokeWidth="1" />
                <rect x="222" y="96" width="178" height="72" fill="#FBF9F4" stroke="#9B968A" strokeWidth="1" />
                <rect x="222" y="180" width="178" height="64" fill="#222521" />
                {/* Technical annotations inside modules */}
                <text x="34" y="56" fill="#F4F1EA" fontFamily="Helvetica, Arial, sans-serif" fontSize="22" fontWeight="600" letterSpacing="-1">
                  Craft × Structure
                </text>
                <text x="288" y="55" fill="#FFFFFF" fontFamily="monospace" fontSize="11" letterSpacing="1.5">
                  SYSTEM 01
                </text>
                <line x1="36" y1="126" x2="176" y2="126" stroke="#181A17" strokeWidth="2" />
                <line x1="36" y1="144" x2="148" y2="144" stroke="#9B968A" strokeWidth="1.5" />
                <line x1="36" y1="160" x2="164" y2="160" stroke="#9B968A" strokeWidth="1.5" />
                <text x="36" y="218" fill="#595D54" fontFamily="monospace" fontSize="10" letterSpacing="1.4">
                  TYPOGRAPHY · CONTRAST
                </text>
                <text x="238" y="138" fill="#181A17" fontFamily="monospace" fontSize="11" letterSpacing="1.2">
                  WCAG 2.2 AA TARGET
                </text>
                <text x="238" y="217" fill="#F4F1EA" fontFamily="monospace" fontSize="11" letterSpacing="1.2">
                  NEXT.JS · STRICT TS
                </text>
              </svg>
            </div>
            <div className="hero-plate-meta">
              <div className="hero-plate-cell">
                <span>Focus</span>
                <strong>SME Websites</strong>
              </div>
              <div className="hero-plate-cell">
                <span>Markets</span>
                <strong>US &amp; UK</strong>
              </div>
              <div className="hero-plate-cell">
                <span>Delivery</span>
                <strong>Direct</strong>
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-bottom-strip">
          <div>
            <span className="hero-spec-label">Positioning</span>
            <span className="hero-spec-value">Design-led independent studio</span>
          </div>
          <div>
            <span className="hero-spec-label">Core Stack</span>
            <span className="hero-spec-value">Next.js, React, TypeScript</span>
          </div>
          <div>
            <span className="hero-spec-label">Communication</span>
            <span className="hero-spec-value">Written updates &amp; walkthroughs</span>
          </div>
          <div>
            <span className="hero-spec-label">Portfolio</span>
            <span className="hero-spec-value">05 curated concept studies</span>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="page-wrap-wide">
          <SectionHeading
            index="01"
            kicker="Selected work / Concept studies"
            title="Five business problems. Five distinct identities."
            description="Independent concept projects exploring how visual direction, information architecture, and purposeful interaction serve real service industries. All studies are fictional demonstrations of capability, not client engagements."
          />
          <div className="work-feature-grid">
            <ProjectCard project={leadProject} variant="lead" />
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="pair" />
            ))}
          </div>
          <div className="section-foot">
            <span className="eyebrow">
              All 05 case studies include live interactive concept interfaces
            </span>
            <Link className="text-link" href="/work">
              View curated archive
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-wrap-wide">
          <SectionHeading
            index="02"
            kicker="Capabilities"
            title="A well-built website is a working business tool."
            description="Every engagement begins with what visitors need to understand and do. Design language and engineering decisions follow directly from that objective."
          />
          <div className="capability-layout">
            <div className="capability-intro">
              <p>
                From focused landing pages to multi-route websites and custom
                web applications, scope stays lean, structured, and maintainable
                after launch.
              </p>
              <Link className="text-link" href="/services">
                Explore service details
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="capability-list">
              {capabilities.map(([num, title, desc]) => (
                <div className="capability-row" key={num}>
                  <span className="num">{num}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="page-wrap-wide">
          <SectionHeading
            index="03"
            kicker="Process"
            title="Clear steps. Documented by default."
            description="A calm, predictable delivery rhythm built around written briefs, shared previews, and focused decision-making—without unnecessary meeting overhead."
          />
          <div className="process-grid">
            {steps.map(([num, title, desc]) => (
              <div className="process-step" key={num}>
                <span className="process-step-num">{num} / 05</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
          <p className="process-note">
            Asynchronous communication through written updates, preview links,
            and recorded walkthroughs is the default. Live calls are scheduled
            whenever they genuinely speed up a decision.
          </p>
        </div>
      </section>

      <section className="contact-band">
        <div className="contact-band-inner">
          <div>
            <span className="eyebrow">Next step</span>
            <h2>Have a website or product worth building properly?</h2>
          </div>
          <Link className="button-primary" href="/contact">
            Start a project brief
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
