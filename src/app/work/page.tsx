import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkArchive } from "@/components/work-archive";
import { MagneticButton } from "@/components/magnetic-button";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore five interactive concept studies showcasing visual design, motion, and web application engineering.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected Work — HK Labs",
    description:
      "Five interactive concept studies uniting art direction, WebGL shaders, and clean frontend engineering.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="page-wrap-wide page-hero">
        <div>
          <span className="kicker-accent">
            <span className="kicker-dot" aria-hidden="true" />
            Portfolio / Concept archive
          </span>
          <h1>
            Selected <span className="text-cobalt">work.</span>
          </h1>
          <p>
            Five distinct digital concepts exploring service websites, material
            finish comparisons, fintech workspaces, scoping apps, and calm
            healthcare experiences.
          </p>
        </div>
        <div className="page-aside">
          01 — 05 / Concept Studies
          <br />
          Filter by capability below
          <br />
          All brands are fictional demonstrations
        </div>
      </section>

      <section className="page-wrap-wide" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
        <WorkArchive />
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <span className="kicker-accent">Next step</span>
            <h2>Imagine this craft tailored to your brand.</h2>
          </div>
          <MagneticButton>
            <Link className="btn-primary" href="/contact">
              <span>Start a project brief</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
