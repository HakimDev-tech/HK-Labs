import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { ProjectArt } from "@/components/project-art";
import { ProjectDemo } from "@/components/project-demo";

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

export default async function CaseStudy({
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
      <section className="page-wrap-wide case-hero">
        <div className="case-topline">
          <Link href="/work" className="case-back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to selected work
          </Link>
          <span className="eyebrow">
            {p.number} / 05 — {p.sector}
          </span>
        </div>
        <h1>
          {p.name}
          <br />
          <em>{p.descriptor}</em>
        </h1>
        <p className="case-lede">{p.summary}</p>
        <div className="concept-badge">
          Concept project — fictional business / design study
        </div>
      </section>

      <div className="page-wrap-wide case-art-wrap">
        <ProjectArt kind={p.display} large />
      </div>

      <div className="page-wrap-wide">
        <div className="case-meta-grid">
          <div>
            <span>Sector</span>
            <strong>{p.sector}</strong>
          </div>
          <div>
            <span>Focus</span>
            <strong>{p.category}</strong>
          </div>
          <div>
            <span>Art direction</span>
            <strong>{p.direction}</strong>
          </div>
          <div>
            <span>Palette</span>
            <strong
              className="project-swatches"
              style={{ marginTop: 4 }}
              aria-label={`Palette colors ${p.palette.join(", ")}`}
            >
              {p.palette.map((hex) => (
                <span
                  key={hex}
                  className="project-swatch"
                  style={{ width: 20, height: 20, backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </strong>
          </div>
        </div>
      </div>

      <div className="page-wrap-wide case-demo-wrap">
        <div className="demo-section-head">
          <span className="mono-accent">Interactive concept preview</span>
          <p>
            Explore a working slice of the proposed experience. All content and
            states are illustrative.
          </p>
        </div>
        <ProjectDemo kind={p.display} />
      </div>

      <section className="page-wrap-wide">
        <div className="case-section">
          <div>
            <span className="eyebrow">01 / Context</span>
            <h2>The business context.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.summary}</p>
            <p>{p.challenge}</p>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">02 / Strategy</span>
            <h2>Make the useful path obvious.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.approach}</p>
            <p>
              Every layout, label, and interaction state is built to support a
              realistic decision-making workflow rather than decorative screen
              fill.
            </p>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">03 / Architecture</span>
            <h2>Proposed solution scope.</h2>
          </div>
          <div className="case-section-body">
            <div className="feature-list">
              {p.features.map((feature, i) => (
                <div className="feature-item" key={feature}>
                  <span>0{i + 1}</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="case-section">
          <div>
            <span className="eyebrow">04 / Implementation</span>
            <h2>Technical notes.</h2>
          </div>
          <div className="case-section-body">
            <p>
              Structured around reusable components, strict TypeScript types,
              responsive CSS grids, and accessible keyboard and screen-reader
              patterns. All sample figures and interfaces are illustrative.
            </p>
            <div className="tech-tags">
              {p.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="case-section" style={{ borderBottom: 0, marginBottom: 0 }}>
          <div>
            <span className="eyebrow">05 / Objective</span>
            <h2>Intended outcome.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.objective}</p>
            <p>
              This represents a design objective only—not a claim of measured
              performance, client revenue, or conversion improvement.
            </p>
          </div>
        </div>

        <div className="next-project">
          <div>
            <span className="eyebrow">Next concept / {next.number}</span>
            <strong>{next.name}</strong>
          </div>
          <Link
            href={`/work/${next.slug}`}
            className="next-project-btn"
            aria-label={`View next concept project: ${next.name}`}
          >
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="contact-band">
        <div className="contact-band-inner">
          <div>
            <span className="eyebrow">Similar challenge?</span>
            <h2>Let’s discuss the real version for your business.</h2>
          </div>
          <Link className="button-primary" href="/contact">
            Start a project brief
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
