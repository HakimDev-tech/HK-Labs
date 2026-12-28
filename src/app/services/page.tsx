import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, development, redesigns, landing pages, interactive experiences, custom web applications, and ongoing maintenance.",
};

const services = [
  [
    "01",
    "Website design & development",
    "For businesses needing a clear, credible primary website.",
    "A custom-designed, responsive website with clean information hierarchy, accessible forms, technical SEO foundations, and maintainable code built for longevity.",
    "Discovery, sitemap & content direction, visual system, frontend engineering, responsive & accessibility QA, launch handover.",
  ],
  [
    "02",
    "Website redesign",
    "For teams outgrowing an outdated or inconsistent site.",
    "A structured rebuild that corrects weak positioning, fragmented components, slow pages, and mobile friction while preserving what already works.",
    "Audit of existing site, prioritized structure plan, new visual direction, component rebuild, migration checklist, QA.",
  ],
  [
    "03",
    "Landing pages",
    "For focused offers, campaigns, or new service lines.",
    "Single-objective pages crafted for clear reading rhythm, crisp offer framing, fast loading, and an unambiguous enquiry path.",
    "Audience & offer framing, section hierarchy, custom design, responsive build, form/CTA wiring.",
  ],
  [
    "04",
    "Interactive web experiences",
    "For offers that benefit from guided tools over static text.",
    "Estimators, before-and-after visual comparisons, multi-step enquiry flows, and interactive product previews tailored to real workflows.",
    "Interaction mapping, state architecture, accessible UI controls, edge-case testing, responsive refinement.",
  ],
  [
    "05",
    "Custom web applications",
    "For operational needs that exceed standard marketing pages.",
    "Scoped web applications built with strict typing, modular UI systems, clear state flows, and documented foundations ready to grow.",
    "Requirements brief, technical architecture, interface system, implementation, testing, handover notes.",
  ],
  [
    "06",
    "Website maintenance",
    "For dependable technical care after launch.",
    "Planned dependency and security updates, content adjustments, layout refinements, and ongoing quality checks within a clear written scope.",
    "Baseline review, update cadence, prioritized adjustments, change notes, periodic technical check-ins.",
  ],
];

export default function Services() {
  return (
    <>
      <section className="page-wrap-wide page-intro">
        <div>
          <span className="eyebrow">Capabilities / Services</span>
          <h1>
            Focused work.
            <br />
            <em>Built properly.</em>
          </h1>
          <p>
            Design and frontend engineering tailored around concrete business
            problems—without bloated retainers or generic template packages.
          </p>
        </div>
        <div className="intro-aside">
          Scope follows the business need.
          <br />
          Clear written proposals before work begins.
          <br />
          No pre-packaged agency theatre.
        </div>
      </section>

      <section className="page-wrap-wide">
        <div className="services-list">
          {services.map(([num, title, fit, scope, process]) => (
            <article className="service-item" key={num}>
              <span className="num">{num}</span>
              <div>
                <h2>{title}</h2>
                <p className="service-fit">{fit}</p>
              </div>
              <div className="service-detail">
                <p>{scope}</p>
                <div className="service-deliverables">
                  <strong>Typical flow: </strong>
                  {process}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-band">
        <div className="contact-band-inner">
          <div>
            <span className="eyebrow">Unsure on exact scope?</span>
            <h2>Start with the problem you want solved.</h2>
          </div>
          <Link className="button-primary" href="/contact">
            Prepare a brief
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
