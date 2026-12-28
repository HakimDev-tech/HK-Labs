import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { ProjectVisual } from "@/components/project-visual";
import { ProjectDemo } from "@/components/project-demo";
import { MagneticButton } from "@/components/magnetic-button";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getProject(p.next)!;

  return (
    <div className="case-shell" data-theme={p.display}>
      <section className="page-wrap-wide case-hero" style={{ paddingTop: "clamp(40px, 5vw, 68px)" }}>
        <div className="case-topline">
          <Link href="/work" className="case-back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to selected work</span>
          </Link>
          <span className="eyebrow">
            {p.number} / 05 — {p.sector}
          </span>
        </div>

        <h1>
          {p.name}
          <br />
          <span>{p.descriptor}</span>
        </h1>
        <p className="hero-sub" style={{ marginBottom: 24 }}>
          {p.summary}
        </p>
        <div className="case-badge">
          Concept study — fictional business &amp; interface demonstration
        </div>
      </section>

      <div className="page-wrap-wide" style={{ marginTop: 40 }}>
        <ProjectVisual kind={p.display} large />
      </div>

      <div className="page-wrap-wide">
        <div className="case-meta-grid">
          <div className="case-meta-card">
            <span>Sector</span>
            <strong>{p.sector}</strong>
          </div>
          <div className="case-meta-card">
            <span>Focus</span>
            <strong>{p.category}</strong>
          </div>
          <div className="case-meta-card">
            <span>Visual direction</span>
            <strong>{p.direction}</strong>
          </div>
          <div className="case-meta-card">
            <span>Palette</span>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              {p.palette.map((color) => (
                <span
                  key={color}
                  title={color}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    background: color,
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="page-wrap-wide" style={{ marginBottom: 72 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap", marginBottom: 18 }}>
          <span className="kicker-accent" style={{ color: "var(--case-accent)" }}>
            Interactive concept demo
          </span>
          <span className="eyebrow">All data &amp; states are illustrative</span>
        </div>
        <ProjectDemo kind={p.display} />
      </section>

      <section className="page-wrap-wide" style={{ paddingBottom: 80 }}>
        <div className="case-section">
          <div>
            <span className="eyebrow">01 / Context</span>
            <h2>The business challenge.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.summary}</p>
            <p>{p.challenge}</p>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">02 / Approach</span>
            <h2>Clarity before decoration.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.approach}</p>
            <p>
              Every layout layer, micro-interaction, and state change is shaped
              around reducing friction for the real person on the other side of
              the screen.
            </p>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">03 / Scope</span>
            <h2>Proposed architecture.</h2>
          </div>
          <div className="case-section-body">
            <div className="feature-grid">
              {p.features.map((feat, i) => (
                <div className="feature-chip" key={feat}>
                  <span>0{i + 1}</span>
                  <div>{feat}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">04 / Engineering</span>
            <h2>Implementation notes.</h2>
          </div>
          <div className="case-section-body">
            <p>
              Built with reusable React components, strict TypeScript models,
              responsive grids, keyboard-friendly controls, and accessible
              contrast targets.
            </p>
            <div className="tag-row">
              {p.stack.map((tech) => (
                <span className="tag-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">05 / Objective</span>
            <h2>Intended outcome.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.objective}</p>
            <p>
              This represents a design goal only—not a claim of measured revenue
              or client conversion results.
            </p>
          </div>
        </div>

        <Link href={`/work/${next.slug}`} className="next-card">
          <div>
            <span className="eyebrow">Next concept / {next.number}</span>
            <strong
              style={{
                display: "block",
                marginTop: 6,
                fontSize: "clamp(1.35rem, 2.5vw, 2rem)",
                fontFamily: "var(--font-display)",
              }}
            >
              {next.name}
            </strong>
          </div>
          <ArrowUpRight size={26} aria-hidden="true" />
        </Link>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <span className="kicker-accent">Similar challenge?</span>
            <h2>Let’s design the real version together.</h2>
          </div>
          <MagneticButton>
            <Link className="btn-primary" href="/contact">
              <span>Start a project brief</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
