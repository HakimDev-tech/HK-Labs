import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { HeroScene } from "@/components/hero-scene";
import { HomeMotion } from "@/components/home-motion";
import { MagneticButton } from "@/components/magnetic-button";
import { SpotlightCard } from "@/components/spotlight-card";
import { ProjectVisual } from "@/components/project-visual";
import { JsonLd } from "@/components/json-ld";

const marqueeItems = [
  "Web Design & Engineering",
  "Interactive WebGL & Shaders",
  "Motion Systems",
  "Custom Web Applications",
  "High-Contrast UI",
  "Website Redesign",
  "Accessibility (WCAG 2.2 AA)",
  "Ongoing Maintenance",
];

const capabilities = [
  ["01", "Website design & dev", "Flagship websites crafted for visual authority, clear messaging, and crisp performance across every screen."],
  ["02", "Website redesign", "Rebuild dated or templated sites into distinctive digital experiences that earn immediate trust."],
  ["03", "Landing pages", "Focused launch and campaign pages engineered to frame an offer clearly and drive action."],
  ["04", "Interactive experiences", "Real-time estimators, comparison sliders, guided flows, and tasteful WebGL accents built for utility."],
  ["05", "Custom web applications", "Maintainable, strictly typed application interfaces tailored to operational business workflows."],
  ["06", "Maintenance & care", "Predictable dependency updates, accessibility reviews, and ongoing refinements after launch."],
];

const processSteps = [
  ["01 / 05", "Discovery", "Align on goals, target audience, constraints, and what a meaningful outcome looks like."],
  ["02 / 05", "Direction", "Define visual language, typography, motion tone, and technical architecture before coding."],
  ["03 / 05", "Build", "Implement responsive components, interactive states, and WebGL/motion polish with strict typing."],
  ["04 / 05", "Review", "Share live preview deployments and concise recorded walkthroughs for clear feedback."],
  ["05 / 05", "Delivery", "Ship cleanly with documentation, QA checks, and optional ongoing maintenance."],
];

export default function Home() {
  const [leadProject, ...restProjects] = projects;

  return (
    <HomeMotion>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          description:
            "Independent digital studio designing and engineering distinctive websites, interactive WebGL experiences, and custom web applications for SMEs.",
          knowsAbout: [
            "Web Design",
            "Frontend Engineering",
            "Interactive WebGL",
            "Custom Web Applications",
            "Accessibility",
          ],
        }}
      />

      {/* Full-bleed Dark Hero with Interactive Three.js GLSL Fluid Shader */}
      <section className="hero-stage">
        <HeroScene />

        <div className="hero-content">
          <div className="hero-status-bar gsap-hero-reveal">
            <span className="kicker-dot" aria-hidden="true" />
            <span className="eyebrow" style={{ color: "var(--ink)" }}>
              HK Labs — Independent Digital Studio
            </span>
          </div>

          <h1 className="hero-title gsap-hero-reveal">
            <span className="line-mask">
              <span className="line-inner">Digital craft built</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                with <span className="text-cobalt">kinetic precision.</span>
              </span>
            </span>
          </h1>

          <p className="hero-sub gsap-hero-reveal">
            We design and engineer distinctive websites, fluid interactive
            experiences, and modern web applications for ambitious SMEs across
            the US and UK—combining senior art direction with clean frontend
            engineering.
          </p>

          <div className="hero-actions gsap-hero-reveal">
            <MagneticButton>
              <Link className="btn-primary" href="/work">
                <span>Explore selected work</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link className="btn-secondary" href="/contact">
                <span>Start a project brief</span>
              </Link>
            </MagneticButton>
          </div>
        </div>

        <div className="hero-meta-rail gsap-hero-reveal">
          <div className="hero-meta-item">
            <span>Discipline</span>
            <strong>Design · WebGL · Engineering</strong>
          </div>
          <div className="hero-meta-item">
            <span>Primary Markets</span>
            <strong>United States &amp; United Kingdom</strong>
          </div>
          <div className="hero-meta-item">
            <span>Workflow</span>
            <strong>Async-first, direct delivery</strong>
          </div>
          <div className="hero-meta-item">
            <span>Portfolio</span>
            <strong>05 interactive concept studies</strong>
          </div>
        </div>
      </section>

      {/* Kinetic Marquee */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span className="marquee-item" key={`${item}-${i}`}>
              <span>{item}</span>
              <span className="marquee-sep" />
            </span>
          ))}
        </div>
      </div>

      {/* Balanced 1 + 2x2 Selected Work Showcase */}
      <section className="section-dark">
        <div className="page-wrap-wide">
          <div className="sec-head gsap-scroll-item">
            <div>
              <span className="kicker-accent">
                <span className="kicker-dot" aria-hidden="true" />
                01 / Selected work
              </span>
              <h2>Five concept studies. Five distinct product worlds.</h2>
            </div>
            <p>
              Each case study pairs tailored visual direction with an independent,
              live website. These are fictional business concepts—not client
              engagements or claims of commercial results.
            </p>
          </div>

          <div className="work-showcase">
            <article className="work-lead-wrap gsap-scroll-item">
              <SpotlightCard>
                <div className="work-lead-grid">
                  <Link
                    href={`/work/${leadProject.slug}`}
                    aria-label={`Open ${leadProject.name} concept case study`}
                  >
                    <ProjectVisual kind={leadProject.display} />
                  </Link>
                  <div className="work-lead-copy">
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <span className="eyebrow">
                        {leadProject.number} / {leadProject.sector}
                      </span>
                      <Link
                        href={`/work/${leadProject.slug}`}
                        className="work-card-title"
                      >
                        <span>{leadProject.name}</span>
                        <ArrowUpRight size={22} aria-hidden="true" />
                      </Link>
                      <p className="work-card-desc">{leadProject.summary}</p>
                    </div>
                    <div className="work-card-foot">
                      <div className="tag-row">
                        {leadProject.filters.map((f) => (
                          <span className="tag-pill" key={f}>
                            {f}
                          </span>
                        ))}
                      </div>
                      <div className="tag-row">
                        <Link
                          href={`/work/${leadProject.slug}`}
                          className="inline-link"
                        >
                          <span>View study</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                        <a
                          href={leadProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-link"
                        >
                          <span>Visit Live Site</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </article>

            {restProjects.map((project) => (
              <article key={project.slug} className="gsap-scroll-item">
                <SpotlightCard>
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Open ${project.name} concept case study`}
                  >
                    <ProjectVisual kind={project.display} />
                  </Link>
                  <div className="work-pair-copy">
                    <span className="eyebrow">
                      {project.number} / {project.sector}
                    </span>
                    <Link
                      href={`/work/${project.slug}`}
                      className="work-card-title"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight size={19} aria-hidden="true" />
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
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono"
                      >
                        Visit Live Site <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 40, display: "flex", justifyContent: "flex-end" }}>
            <Link href="/work" className="inline-link">
              <span>Explore full archive &amp; filters</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* High-Contrast Light Section for Editorial Rhythm */}
      <section className="section-light">
        <div className="page-wrap-wide">
          <div className="sec-head gsap-scroll-item">
            <div>
              <span className="kicker-accent">02 / Capabilities</span>
              <h2>Engineered for real commercial outcomes.</h2>
            </div>
            <p>
              Visual identity, motion choreography, and strict frontend
              engineering handled together—so design intent survives all the way
              to production.
            </p>
          </div>

          <div className="cap-grid">
            {capabilities.map(([num, title, desc]) => (
              <div className="cap-card gsap-scroll-item" key={num}>
                <span className="cap-num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, display: "flex", justifyContent: "flex-end" }}>
            <Link href="/services" className="btn-light">
              <span>Inspect services in detail</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-dark">
        <div className="page-wrap-wide">
          <div className="sec-head gsap-scroll-item">
            <div>
              <span className="kicker-accent">
                <span className="kicker-dot" aria-hidden="true" />
                03 / Process
              </span>
              <h2>Focused delivery. Transparent at every stage.</h2>
            </div>
            <p>
              Written briefs, live preview URLs, and concise recorded
              walkthroughs keep progress crisp without filling your calendar.
            </p>
          </div>

          <div className="process-timeline">
            {processSteps.map(([num, title, desc]) => (
              <div className="process-node gsap-scroll-item" key={num}>
                <span>{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <span className="kicker-accent">
              <span className="kicker-dot" aria-hidden="true" />
              Start a conversation
            </span>
            <h2>Ready to build something unmistakably sharp?</h2>
          </div>
          <MagneticButton>
            <Link className="btn-primary" href="/contact">
              <span>Prepare a project brief</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </HomeMotion>
  );
}
