import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "The design standards, engineering principles, and direct async-first workflow behind HK Labs.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Studio — HK Labs",
    description:
      "Independent digital studio principles uniting art direction, motion systems, and frontend engineering.",
    url: "/about",
  },
};

const standards = [
  "Solve the real communication problem before adding visual effects.",
  "Use motion and 3D to clarify depth and intent—never to slow users down.",
  "Maintain strict WCAG 2.2 AA contrast, keyboard access, and reduced-motion parity.",
  "Design responsive layouts deliberately across mobile, laptop, and ultrawide screens.",
  "Communicate scope, trade-offs, and progress transparently in writing.",
  "Ship clean, strict TypeScript codebases built to be maintained long term.",
];

export default function AboutPage() {
  return (
    <>
      <section className="page-wrap-wide page-hero">
        <div>
          <span className="kicker-accent">
            <span className="kicker-dot" aria-hidden="true" />
            Studio / Philosophy
          </span>
          <h1>
            Independent
            <br />
            <span className="text-cobalt">by conviction.</span>
          </h1>
          <p>
            HK Labs is an independent digital studio uniting sharp visual
            direction, tactile interaction design, and dependable frontend
            engineering for growing businesses.
          </p>
        </div>
        <div className="page-aside">
          Small, focused delivery
          <br />
          Direct studio communication
          <br />
          Zero agency theatre
        </div>
      </section>

      <section className="section-dark">
        <div className="page-wrap-wide about-layout">
          <h2 className="about-lead">
            Motion catches the eye. Clarity earns the trust.
          </h2>
          <div className="about-prose">
            <p>
              Great digital products balance craft and restraint. Every shader,
              transition, and typographic contrast exists to make an experience
              feel intentional, fluid, and immediately legible—not like a
              template stitched together from interchangeable parts.
            </p>
            <p>
              By keeping brand thinking, UI design, and engineering under one
              roof, decisions stay cohesive from first concept to production
              deployment. Nothing gets lost between disconnected handoffs.
            </p>
            <p>
              Work runs asynchronously by default with crisp written updates,
              shared preview links, and recorded walkthroughs. Live calls are
              always available when a real-time discussion speeds things up.
            </p>
            <p>
              All projects displayed in the portfolio are explicitly labelled
              fictional concept studies created to demonstrate design range and
              engineering craft. No client relationships or business results are
              fabricated.
            </p>
          </div>
        </div>
      </section>

      <section className="section-carbon">
        <div className="page-wrap-wide about-layout">
          <div>
            <span className="kicker-accent">Working standards</span>
            <h2 className="about-lead" style={{ marginTop: 14 }}>
              Built like real software.
              <br />
              Directed like real design.
            </h2>
          </div>
          <div className="principles-list">
            {standards.map((item, i) => (
              <div className="principle-row" key={item}>
                <span>0{i + 1}</span>
                <div>{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <span className="kicker-accent">Work together</span>
            <h2>A clear brief is the best way to begin.</h2>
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
