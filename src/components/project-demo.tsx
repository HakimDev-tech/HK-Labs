"use client";

import { useState } from "react";
import { ArrowRight, Check, Clock, FileText, ShieldCheck } from "lucide-react";
import type { ProjectTheme } from "@/lib/projects";

export function ProjectDemo({ kind }: { kind: ProjectTheme }) {
  const [choice, setChoice] = useState("Cooling");
  const [step, setStep] = useState(0);
  const [range, setRange] = useState(52);
  const [tab, setTab] = useState("Overview");
  const [area, setArea] = useState(2400);
  const [frequency, setFrequency] = useState("Weekly");
  const [submitted, setSubmitted] = useState(false);

  if (kind === "ember") {
    return (
      <section
        className="demo-shell"
        aria-label="Emberline Mechanical service request demo"
      >
        <div className="demo-top">
          <span>Emberline / Service Request Flow</span>
          <span>Interactive concept</span>
        </div>
        <div className="demo-body-ember">
          <div className="demo-ember-main">
            <span className="mono-accent">Service support / 01</span>
            <h3>
              {step === 0 ? "What can we help with?" : "Your request, staged."}
            </h3>
            <p>
              {step === 0
                ? "Select a service line to preview how the guided enquiry begins. No information is transmitted."
                : `You selected ${choice}. In a live build, this step collects property type, postcode/ZIP, and preferred callback window.`}
            </p>
            <div className="demo-choice-row" role="group" aria-label="Service type">
              {["Cooling", "Heating", "Maintenance"].map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={choice === value}
                  className={choice === value ? "selected" : ""}
                  onClick={() => {
                    setChoice(value);
                    setStep(0);
                  }}
                >
                  {value}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="demo-action-btn"
              onClick={() => setStep(step === 0 ? 1 : 0)}
            >
              {step === 0 ? "Continue request" : "Back to service selection"}
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="demo-ember-side">
            <span>Selected service</span>
            <strong>{choice}</strong>
            <span>Request progress</span>
            <b>0{step + 1} / 02</b>
            <div className="demo-progress" aria-hidden="true">
              <i style={{ width: step === 1 ? "100%" : "50%" }} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (kind === "slate") {
    return (
      <section
        className="demo-shell demo-slate"
        aria-label="Slate & Shore Roofing finish comparison demo"
      >
        <div className="demo-top">
          <span>S&amp;S / Project Archive Study</span>
          <span>Drag or use arrow keys</span>
        </div>
        <div className="slate-demo-stage">
          <div className="slate-layer" aria-hidden="true">
            <svg
              viewBox="0 0 900 340"
              preserveAspectRatio="xMidYMid slice"
              className="slate-before-svg"
            >
              <rect width="900" height="340" fill="#B9B7AC" />
              <polygon points="0,340 450,70 900,340" fill="#686E65" />
              <line x1="0" y1="340" x2="450" y2="70" stroke="#8C8F85" strokeWidth="6" />
              <line x1="450" y1="70" x2="900" y2="340" stroke="#8C8F85" strokeWidth="6" />
              <g stroke="#545A52" strokeWidth="1" opacity="0.55">
                <line x1="250" y1="190" x2="650" y2="190" />
                <line x1="175" y1="235" x2="725" y2="235" />
                <line x1="100" y1="280" x2="800" y2="280" />
              </g>
            </svg>
          </div>
          <div
            className="slate-layer"
            style={{ clipPath: `inset(0 ${100 - range}% 0 0)` }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 900 340"
              preserveAspectRatio="xMidYMid slice"
              className="slate-after-svg"
            >
              <rect width="900" height="340" fill="#DBD6CA" />
              <polygon points="0,340 450,70 900,340" fill="#24332E" />
              <polygon points="0,340 450,70 450,340" fill="#1B2723" />
              <polyline points="0,340 450,70 900,340" stroke="#9A7C59" strokeWidth="8" fill="none" />
              <g stroke="#F4F1EA" strokeWidth="1" opacity="0.22">
                <line x1="250" y1="190" x2="650" y2="190" />
                <line x1="175" y1="235" x2="725" y2="235" />
                <line x1="100" y1="280" x2="800" y2="280" />
              </g>
            </svg>
          </div>
          <div
            className="slate-divider"
            style={{ left: `${range}%` }}
            aria-hidden="true"
          >
            <div className="slate-handle">↔</div>
          </div>
          <input
            aria-label="Compare weathered roof elevation with proposed slate renewal"
            className="slate-range-input"
            type="range"
            min="8"
            max="92"
            value={range}
            onChange={(e) => setRange(Number(e.target.value))}
          />
          <span className="slate-tag slate-tag-before">Existing elevation</span>
          <span className="slate-tag slate-tag-after">Proposed slate finish</span>
        </div>
        <div className="slate-demo-footer">
          <strong>Residential roof renewal — Concept Study 024</strong>
          <span className="mono">{range}% proposed finish visible</span>
        </div>
      </section>
    );
  }

  if (kind === "ledger") {
    return (
      <section
        className="demo-shell demo-ledger"
        aria-label="Ledger & Loom client workspace demo"
      >
        <div className="demo-top">
          <span>Ledger &amp; Loom / Client Workspace</span>
          <span>Illustrative data only</span>
        </div>
        <div className="ledger-demo-head">
          <div>
            <span className="eyebrow">Sample account / Q1 2026</span>
            <h3>Good morning, Jordan.</h3>
            <p>Your monthly bookkeeping cycle, structured in one place.</p>
          </div>
          <div className="ledger-avatar" aria-hidden="true">
            JL
          </div>
        </div>
        <div className="ledger-tabs" role="tablist" aria-label="Workspace sections">
          {["Overview", "Documents", "Tasks"].map((label) => (
            <button
              type="button"
              role="tab"
              aria-selected={tab === label}
              className={tab === label ? "active" : ""}
              onClick={() => setTab(label)}
              key={label}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="ledger-demo-body" role="tabpanel">
          {tab === "Overview" && (
            <>
              <div className="ledger-stat">
                <span>Monthly close status</span>
                <strong>On schedule</strong>
                <small>
                  <Check size={14} aria-hidden="true" /> Illustrative cycle state
                </small>
              </div>
              <div className="ledger-stat">
                <span>Open items</span>
                <strong>03 items</strong>
                <small>2 documents · 1 review task</small>
              </div>
            </>
          )}
          {tab === "Documents" && (
            <>
              <div className="ledger-task">
                <FileText size={16} aria-hidden="true" />
                <span>Operating account statement</span>
                <b>Requested</b>
              </div>
              <div className="ledger-task">
                <FileText size={16} aria-hidden="true" />
                <span>Quarterly expense summary</span>
                <b>Uploaded</b>
              </div>
            </>
          )}
          {tab === "Tasks" && (
            <>
              <div className="ledger-task">
                <Check size={16} aria-hidden="true" />
                <span>Connect accounting feed</span>
                <b>Complete</b>
              </div>
              <div className="ledger-task">
                <Clock size={16} aria-hidden="true" />
                <span>Confirm expense categories</span>
                <b>In review</b>
              </div>
            </>
          )}
        </div>
        <p className="demo-disclaimer">
          Fictional workspace and sample status only. No real financial data is collected or displayed.
        </p>
      </section>
    );
  }

  if (kind === "neat") {
    const rateLow =
      frequency === "Daily"
        ? 0.12
        : frequency === "Weekly"
        ? 0.045
        : frequency === "Bi-weekly"
        ? 0.028
        : 0.016;
    const rateHigh =
      frequency === "Daily"
        ? 0.17
        : frequency === "Weekly"
        ? 0.065
        : frequency === "Bi-weekly"
        ? 0.04
        : 0.024;
    const low = Math.round(area * rateLow).toLocaleString("en-US");
    const high = Math.round(area * rateHigh).toLocaleString("en-US");

    return (
      <section
        className="demo-shell demo-neat"
        aria-label="Neatline Commercial scope estimator demo"
      >
        <div className="demo-top">
          <span>Neatline / Scope Brief Builder</span>
          <span>Illustrative calculation</span>
        </div>
        <div className="neat-demo-grid">
          <div className="neat-controls">
            <span className="mono-accent" style={{ color: "#44661a" }}>
              Facility parameters
            </span>
            <h3>Describe your workspace</h3>
            <label className="demo-label" htmlFor="neat-area">
              <span>Approximate floor area</span>
              <strong>{area.toLocaleString("en-US")} sq ft</strong>
            </label>
            <input
              id="neat-area"
              type="range"
              min="500"
              max="10000"
              step="100"
              value={area}
              onChange={(e) => {
                setArea(Number(e.target.value));
                setSubmitted(false);
              }}
            />
            <label className="demo-label" htmlFor="neat-frequency">
              <span>Cleaning frequency</span>
            </label>
            <select
              id="neat-frequency"
              value={frequency}
              onChange={(e) => {
                setFrequency(e.target.value);
                setSubmitted(false);
              }}
            >
              <option>Daily</option>
              <option>Weekly</option>
              <option>Bi-weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className="neat-estimate">
            <span>Illustrative range</span>
            <strong>
              ${low}–${high}
            </strong>
            <small>Per visit · demo calculation for {frequency.toLowerCase()} service</small>
            <button
              type="button"
              onClick={() => setSubmitted((prev) => !prev)}
            >
              {submitted ? "Brief noted locally in demo" : "Preview service brief"}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="demo-disclaimer">
          Illustrative calculation only, not a binding quote. Real pricing depends on site walkthrough and scope.
        </p>
      </section>
    );
  }

  return (
    <section
      className="demo-shell demo-alder"
      aria-label="Alder Dental Studio appointment request demo"
    >
      <div className="demo-top">
        <span>Alder / Appointment Request Flow</span>
        <span>Interactive concept</span>
      </div>
      <div className="alder-demo-inner">
        <div className="alder-main">
          <span className="mono-accent" style={{ color: "#8c5238" }}>
            Patient enquiry
          </span>
          <h3>Choose a preferred time window.</h3>
          <p>
            Select a part of the day to preview how an approachable,
            low-pressure appointment request works without collecting medical
            history up front.
          </p>
          <div className="alder-slots" role="group" aria-label="Preferred time window">
            {["Morning", "Afternoon", "Late day"].map((slot) => (
              <button
                type="button"
                key={slot}
                aria-pressed={choice === slot}
                className={choice === slot ? "selected" : ""}
                onClick={() => {
                  setChoice(slot);
                  setSubmitted(false);
                }}
              >
                {slot}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="alder-request"
            onClick={() => setSubmitted(true)}
          >
            {submitted ? "Preference previewed in demo" : `Preview ${choice.toLowerCase()} request`}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="alder-info">
          <ShieldCheck size={24} aria-hidden="true" color="#3b4b43" />
          <strong>Clear, unhurried information.</strong>
          <span>
            Requests are preferences only, not confirmed clinical bookings. No
            patient data is transmitted or stored.
          </span>
          <small>FICTIONAL PRACTICE / CONCEPT STUDY 05</small>
        </div>
      </div>
    </section>
  );
}
