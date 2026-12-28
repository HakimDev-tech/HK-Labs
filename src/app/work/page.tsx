import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectArt } from "@/components/project-art";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Curated concept studies exploring visual identity, information architecture, and interactive web experiences for service businesses.",
};

export default function Work() {
  return (
    <>
      <section className="page-wrap-wide page-intro">
        <div>
          <span className="eyebrow">Portfolio archive / Concept studies</span>
          <h1>
            Selected <em>work.</em>
          </h1>
          <p>
            Five independent concept studies spanning HVAC, architectural
            roofing, bookkeeping, commercial facilities, and modern healthcare.
            Each demonstrates a distinct brand direction paired with a working
            interface concept.
          </p>
        </div>
        <div className="intro-aside">
          01 — 05 / Concept archive
          <br />
          All businesses shown are fictional
          <br />
          and presented strictly as design studies.
        </div>
      </section>

      <section className="page-wrap-wide archive-index">
        {projects.map((project, idx) => (
          <article
            key={project.slug}
            className={`archive-item ${idx % 2 === 1 ? "is-reversed" : ""}`}
          >
            <div className="archive-visual">
              <Link
                href={`/work/${project.slug}`}
                className="project-visual-link"
                aria-label={`View ${project.name} concept case study`}
              >
                <ProjectArt kind={project.display} />
                <span className="visual-open" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </div>
            <div className="archive-copy">
              <div className="project-meta-top">
                <span className="mono-accent">
                  {project.number} / {project.sector}
                </span>
                <span
                  className="project-swatches"
                  aria-label={`Color palette for ${project.name}`}
                >
                  {project.palette.map((color) => (
                    <span
                      key={color}
                      className="project-swatch"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </span>
              </div>
              <h2>
                <Link href={`/work/${project.slug}`}>{project.name}</Link>
              </h2>
              <p>{project.summary}</p>
              <div className="archive-spec-list">
                <div>
                  <span>Capability</span>
                  <strong>{project.category}</strong>
                </div>
                <div>
                  <span>Visual direction</span>
                  <strong>{project.descriptor}</strong>
                </div>
              </div>
              <div>
                <Link
                  href={`/work/${project.slug}`}
                  className="button-secondary"
                >
                  Open case study
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="contact-band">
        <div className="contact-band-inner">
          <div>
            <span className="eyebrow">Build the real version</span>
            <h2>Ready to bring this level of clarity to your business?</h2>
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
