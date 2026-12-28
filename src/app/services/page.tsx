import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicesShowcase } from "@/components/services-showcase";
import { MagneticButton } from "@/components/magnetic-button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design and development, redesigns, landing pages, interactive experiences, custom web applications, and ongoing maintenance.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — HK Labs",
    description:
      "Design, motion, and frontend engineering services scoped around real business needs.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-wrap-wide page-hero">
        <div>
          <span className="kicker-accent">
            <span className="kicker-dot" aria-hidden="true" />
            Capabilities / Services
          </span>
          <h1>
            Focused craft.
            <br />
            <span className="text-cobalt">Engineered right.</span>
          </h1>
          <p>
            Select any capability below to inspect how HK Labs scopes, designs,
            and ships digital work without bloated retainers or generic
            packages.
          </p>
        </div>
        <div className="page-aside">
          Custom scope per business need
          <br />
          Clear written proposals upfront
          <br />
          No inflated pricing tiers
        </div>
      </section>

      <section className="page-wrap-wide" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
        <ServicesShowcase />
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <span className="kicker-accent">Not sure where to start?</span>
            <h2>Begin with the problem you want solved.</h2>
          </div>
          <MagneticButton>
            <Link className="btn-primary" href="/contact">
              <span>Prepare a project brief</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
