"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";

const serviceItems = [
  {
    num: "01",
    title: "Website design & development",
    fit: "For businesses needing a distinctive, high-trust digital flagship.",
    scope:
      "Bespoke visual direction, responsive layout architecture, subtle motion, accessible components, technical SEO, and clean Next.js engineering built to last.",
    flow: "Discovery → Direction & Prototype → Design & Motion → Frontend Build → QA & Handover",
  },
  {
    num: "02",
    title: "Website redesign",
    fit: "For teams outgrowing a dated, slow, or generic site.",
    scope:
      "A comprehensive reset of hierarchy, typography, brand expression, mobile ergonomics, and performance—removing visual clutter without losing clarity.",
    flow: "Live Audit → Prioritized Architecture → New Visual System → Rebuild → Launch",
  },
  {
    num: "03",
    title: "Landing pages",
    fit: "For product launches, campaigns, or focused service offers.",
    scope:
      "Sharp, single-objective pages designed around strong visual pacing, persuasive framing, fast load performance, and frictionless enquiry actions.",
    flow: "Offer Framing → Wireframe & Tone → Design & Kinetic Polish → Build & QA",
  },
  {
    num: "04",
    title: "Interactive web experiences",
    fit: "For brands wanting tactile tools, WebGL accents, or guided flows.",
    scope:
      "Interactive estimators, comparison sliders, multi-step enquiry builders, and tasteful shader/motion scenes that deepen comprehension rather than distract.",
    flow: "Interaction Concept → Motion Study → Accessible Implementation → Performance Tuning",
  },
  {
    num: "05",
    title: "Custom web applications",
    fit: "For operational workflows that go beyond marketing websites.",
    scope:
      "Scoped web apps built with strict TypeScript, clear state management, modular UI systems, and maintainable documentation ready for future growth.",
    flow: "Requirements Spec → Technical Architecture → Component System → Build & Testing",
  },
  {
    num: "06",
    title: "Website maintenance",
    fit: "For ongoing reliability, updates, and iterative improvements.",
    scope:
      "Scheduled dependency updates, accessibility and performance audits, content adjustments, and targeted enhancements inside a transparent written scope.",
    flow: "Baseline Check → Update Cadence → Change Notes → Continuous Care",
  },
];

export function ServicesShowcase() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="services-accordion">
      {serviceItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div className="service-acc-item" key={item.num}>
            <button
              type="button"
              className="service-acc-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="service-acc-num">{item.num}</span>
              <span className="service-acc-title">{item.title}</span>
              {isOpen ? (
                <Minus size={20} aria-hidden="true" />
              ) : (
                <Plus size={20} aria-hidden="true" />
              )}
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="service-acc-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="service-acc-body">
                    <div>
                      <p style={{ color: "var(--ink)", fontWeight: 500, marginBottom: 10 }}>
                        {item.fit}
                      </p>
                      <p>{item.scope}</p>
                    </div>
                    <div className="service-flow-box">
                      <span>Typical delivery flow</span>
                      <p style={{ fontSize: 13, margin: 0 }}>{item.flow}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
