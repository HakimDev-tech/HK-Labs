import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "The design philosophy, engineering standards, and direct working principles behind HK Labs.",
};

const principles = [
  "Understand the business problem before choosing the interface pattern.",
  "Every typographic, visual, and structural element must earn its place.",
  "Accessibility and contrast are baseline craft, never a late patch.",
  "Performance is part of design quality—not an afterthought.",
  "Keep scope, trade-offs, and progress transparent in writing.",
  "Deliver clean, maintainable code your team can actually own.",
];

export default function About() {
  return (
    <>
      <section className="page-wrap-wide page-intro">
        <div>
          <span className="eyebrow">Studio / Philosophy</span>
          <h1>
            Independent
            <br />
            <em>by design.</em>
          </h1>
          <p>
            HK Labs is an independent digital studio focused on thoughtful
            websites, interactive experiences, and dependable web engineering
            for small and medium-sized businesses.
          </p>
        </div>
        <div className="intro-aside">
          Small, deliberate engagements.
          <br />
          Direct communication throughout.
          <br />
          Zero agency theatre.
        </div>
      </section>

      <section className="page-wrap-wide">
        <div className="about-grid">
          <h2 className="about-statement">
            Visual quality means very little without <em>clarity</em> behind it.
          </h2>
          <div className="about-copy">
            <p>
              Effective digital work starts with understanding the business, the
              audience, and the decision the website needs to support. Visual
              direction should reinforce comprehension—never compete with it.
            </p>
            <p>
              HK Labs unites brand thinking, interface design, and frontend
              engineering inside a single cohesive workflow. Decisions stay
              visible, components stay consistent, and implementation is kept
              deliberately clean and maintainable.
            </p>
            <p>
              Communication runs asynchronously by default—clear written updates,
              working previews, and concise recorded walkthroughs. Live calls
              are arranged whenever a real-time discussion adds genuine value.
            </p>
            <p>
              All projects featured in the portfolio are clearly labelled
              fictional concept studies created to demonstrate design range and
              engineering approach. They do not represent client commissions or
              verified commercial metrics.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="page-wrap-wide philosophy">
          <div>
            <span className="eyebrow">Working standards</span>
            <h2>
              Less noise.
              <br />
              More craft.
            </h2>
          </div>
          <div className="principles">
            {principles.map((principle, i) => (
              <div className="principle" key={principle}>
                <span>0{i + 1}</span>
                <div>{principle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band">
        <div className="contact-band-inner">
          <div>
            <span className="eyebrow">Work together</span>
            <h2>A clear brief is the best way to begin.</h2>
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
