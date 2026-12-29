"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectFilter } from "@/lib/projects";
import { ProjectVisual } from "./project-visual";
import { SpotlightCard } from "./spotlight-card";

const filterOptions: Array<"All" | ProjectFilter> = [
  "All",
  "Web Design",
  "Interactive UI",
  "Web Apps",
];

export function WorkArchive() {
  const [active, setActive] = useState<"All" | ProjectFilter>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((p) => p.filters.includes(active));

  return (
    <div>
      <div className="filter-bar" role="tablist" aria-label="Filter projects by capability">
        {filterOptions.map((option) => {
          const isActive = active === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-btn ${isActive ? "is-active" : ""}`}
              onClick={() => setActive(option)}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-bg"
                  className="filter-active-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {option}
            </button>
          );
        })}
      </div>

      <motion.div layout className="work-showcase">
        <AnimatePresence mode="popLayout">
          {visible.map((project, idx) => {
            const isLead = active === "All" && idx === 0;
            return (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className={isLead ? "work-lead-wrap" : ""}
              >
                <SpotlightCard>
                  <div className={isLead ? "work-lead-grid" : ""}>
                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`Open ${project.name} concept case study`}
                    >
                      <ProjectVisual kind={project.display} />
                    </Link>
                    <div className={isLead ? "work-lead-copy" : "work-pair-copy"}>
                      <span className="eyebrow">
                        {project.number} / {project.sector}
                      </span>
                      <Link
                        href={`/work/${project.slug}`}
                        className="work-card-title"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </Link>
                      <p className="work-card-desc">{project.summary}</p>
                      <div className="work-card-foot">
                        <div className="tag-row">
                          {project.filters.map((f) => (
                            <span className="tag-pill" key={f}>
                              {f}
                            </span>
                          ))}
                        </div>
                        <div className="tag-row">
                          <Link href={`/work/${project.slug}`} className="mono">
                            View study
                          </Link>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mono"
                          >
                            Visit Live Site <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
