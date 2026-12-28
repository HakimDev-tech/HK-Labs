import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectArt } from "./project-art";

export function ProjectCard({
  project,
  variant = "pair",
}: {
  project: Project;
  variant?: "lead" | "pair";
}) {
  return (
    <article
      className={`project-card ${variant === "lead" ? "work-lead" : "work-pair"}`}
    >
      <Link
        href={`/work/${project.slug}`}
        className="project-visual-link"
        aria-label={`Open ${project.name} concept case study`}
      >
        <ProjectArt kind={project.display} large={variant === "lead"} />
        <span className="visual-open" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </Link>
      <div className="project-card-meta">
        <div className="project-meta-top">
          <span className="eyebrow">
            {project.number} / {project.sector}
          </span>
          <span className="mono" style={{ color: "var(--ink-muted)" }}>
            {project.category}
          </span>
        </div>
        <Link href={`/work/${project.slug}`} className="project-title">
          <span>{project.name}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <p>{project.summary}</p>
        <div className="project-meta-foot">
          <span className="project-descriptor">{project.descriptor}</span>
          <span
            className="project-swatches"
            aria-label={`Color direction for ${project.name}`}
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
      </div>
    </article>
  );
}
