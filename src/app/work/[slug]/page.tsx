import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECT_THEME_CONFIG, getProject, projects } from "@/lib/projects";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ProjectVisual } from "@/components/project-visual";
import { MagneticButton } from "@/components/magnetic-button";
import { CaseStudyScene } from "@/components/case-study-scene";
import { JsonLd } from "@/components/json-ld";
import styles from "@/app/case-study.module.css";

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
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.name} — ${SITE_NAME} Concept Study`,
      description: p.summary,
      url: `/work/${p.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} — ${SITE_NAME} Concept Study`,
      description: p.summary,
    },
  };
}

const sectionLinks = [
  ["#context", "01 Context"],
  ["#approach", "02 Approach"],
  ["#scope", "03 Scope"],
  ["#engineering", "04 Engineering"],
  ["#objective", "05 Objective"],
] as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getProject(p.next)!;
  const caseAccentStyle = {
    "--case-accent": PROJECT_THEME_CONFIG[p.display].accent,
  } as CSSProperties;

  return (
    <div className="case-shell" data-theme={p.display} style={caseAccentStyle}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${p.name} — Concept Study`,
          description: p.summary,
          genre: p.sector,
          creator: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
          isBasedOn:
            "Fictional concept study created to demonstrate design and frontend engineering.",
        }}
      />

      <section className={`case-hero ${styles.heroSection}`}>
        <CaseStudyScene kind={p.display} />
        <div className={`page-wrap-wide ${styles.heroInner}`}>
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
          <p className={`hero-sub ${styles.heroSummary}`}>{p.summary}</p>
          <div className={styles.badgeRow}>
            <div className="case-badge">
              Concept study — fictional business &amp; interface demonstration
            </div>
            <nav
              aria-label="Case study sections"
              className={styles.sectionNav}
            >
              {sectionLinks.map(([href, label]) => (
                <a key={href} href={href} className={styles.sectionPill}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className={styles.badgeRow}>
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>View GitHub Repository</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div className={`page-wrap-wide ${styles.visualWrap}`}>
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
            <div className={styles.paletteRow}>
              {p.palette.map((color) => (
                <span
                  key={color}
                  title={color}
                  className={styles.paletteSwatch}
                  style={{ background: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className={`page-wrap-wide ${styles.sectionsWrap}`}>
        <div id="context" className={`case-section ${styles.sectionAnchor}`}>
          <div>
            <span className="eyebrow">01 / Context</span>
            <h2>The business challenge.</h2>
          </div>
          <div className="case-section-body">
            <p>{p.summary}</p>
            <p>{p.challenge}</p>
          </div>
        </div>

        <div id="approach" className={`case-section ${styles.sectionAnchor}`}>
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

        <div id="scope" className={`case-section ${styles.sectionAnchor}`}>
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

        <div id="engineering" className={`case-section ${styles.sectionAnchor}`}>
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

        <div id="objective" className={`case-section ${styles.sectionAnchor}`}>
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
            <strong className={styles.nextTitle}>{next.name}</strong>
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
