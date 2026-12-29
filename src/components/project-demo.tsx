"use client";

import { useState } from "react";
import { ArrowRight, Check, Clock, FileText, ShieldCheck } from "lucide-react";
import { PROJECT_THEME_CONFIG, type ProjectTheme } from "@/lib/projects";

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
      <section className="demo-shell" aria-label="Emberline Mechanical service request demo">
        <div className="demo-top">
          <span>Emberline / Service Request Flow</span>
          <span>Interactive concept</span>
        </div>
        <div className="demo-grid-2">
          <div className="demo-pad">
            <span className="kicker-accent" style={{ color: "var(--case-accent)" }}>
              Service support / 01
            </span>
            <h3>{step === 0 ? "What can we help with?" : "Your request, staged."}</h3>
            <p>
              {step === 0
                ? "Select a service line to preview how the guided enquiry begins. No information is transmitted."
                : `Selected: ${choice}. In production, step 02 gathers postcode/ZIP, property type, and preferred callback window.`}
            </p>
            <div className="demo-choices" role="group" aria-label="Service type">
              {["Cooling", "Heating", "Maintenance"].map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={choice === value}
                  className={`demo-choice-btn ${choice === value ? "is-selected" : ""}`}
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
              className="btn-primary"
              onClick={() => setStep(step === 0 ? 1 : 0)}
            >
              <span>{step === 0 ? "Continue request" : "Back to selection"}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="demo-side">
            <span className="eyebrow">Selected service</span>
            <strong style={{ fontSize: 26, fontFamily: "var(--font-display)" }}>{choice}</strong>
            <span className="eyebrow">Flow progress</span>
            <strong className="mono">0{step + 1} / 02</strong>
            <div className="demo-progress-track" aria-hidden="true">
              <div className="demo-progress-fill" style={{ width: step === 1 ? "100%" : "50%" }} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (kind === "slate") {
    return (
      <section className="demo-shell" aria-label="Slate & Shore Roofing finish comparison demo">
        <div className="demo-top">
          <span>S&amp;S / Finish Comparison Study</span>
          <span>Drag or use arrow keys</span>
        </div>
        <div className="slate-stage">
          <div
            className="slate-layer"
            style={{
              background:
                "linear-gradient(135deg, #2B3038 0%, #464E59 48%, #343A43 100%)",
            }}
            aria-hidden="true"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 42px)",
              }}
            />
          </div>
          <div
            className="slate-layer"
            style={{
              clipPath: `inset(0 ${100 - range}% 0 0)`,
              background:
                "radial-gradient(60% 80% at 30% 25%, rgba(194,155,107,0.28), transparent 65%), linear-gradient(135deg, #0D161D 0%, #1C2E3A 55%, #121D26 100%)",
            }}
            aria-hidden="true"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(194,155,107,0.16) 0 1px, transparent 1px 42px)",
              }}
            />
          </div>
          <div className="slate-divider" style={{ left: `${range}%` }} aria-hidden="true">
            <div className="slate-knob">↔</div>
          </div>
          <input
            aria-label="Compare weathered material tone with proposed slate finish"
            className="slate-input"
            type="range"
            min="8"
            max="92"
            value={range}
            onChange={(e) => setRange(Number(e.target.value))}
          />
          <span className="slate-label" style={{ left: 14 }}>
            Existing tone
          </span>
          <span
            className="slate-label"
            style={{ right: 14, borderColor: "rgba(194,155,107,0.6)" }}
          >
            Proposed slate finish
          </span>
        </div>
        <div className="demo-note-bar" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span>Concept material study — interactive surface blend</span>
          <span>{range}% proposed finish visible</span>
        </div>
      </section>
    );
  }

  if (kind === "ledger") {
    return (
      <section className="demo-shell" aria-label="Ledger & Loom client workspace demo">
        <div className="demo-top">
          <span>Ledger &amp; Loom / Client Workspace</span>
          <span>Illustrative sample data</span>
        </div>
        <div className="demo-pad" style={{ paddingBottom: 20 }}>
          <span className="eyebrow">Sample account / Q1</span>
          <h3 style={{ marginTop: 8 }}>Good morning, Jordan.</h3>
          <p>Your monthly close, documents, and open review items in one calm view.</p>
        </div>
        <div className="demo-tabs" role="tablist" aria-label="Workspace tabs">
          {["Overview", "Documents", "Tasks"].map((label) => (
            <button
              type="button"
              role="tab"
              aria-selected={tab === label}
              className={`demo-tab-btn ${tab === label ? "is-active" : ""}`}
              onClick={() => setTab(label)}
              key={label}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="demo-stats-grid" role="tabpanel">
          {tab === "Overview" && (
            <>
              <div className="demo-stat-box">
                <span className="eyebrow">Close status</span>
                <strong style={{ fontSize: 22, fontFamily: "var(--font-display)" }}>On schedule</strong>
                <small style={{ color: "var(--ink-secondary)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Check size={14} aria-hidden="true" /> Demo state only
                </small>
              </div>
              <div className="demo-stat-box">
                <span className="eyebrow">Open items</span>
                <strong style={{ fontSize: 22, fontFamily: "var(--font-display)" }}>03 items</strong>
                <small style={{ color: "var(--ink-secondary)" }}>2 documents · 1 review task</small>
              </div>
            </>
          )}
          {tab === "Documents" && (
            <>
              <div className="demo-stat-box" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <FileText size={16} aria-hidden="true" />
                <span>Operating statement</span>
                <span className="mono" style={{ marginLeft: "auto", color: "var(--case-accent)" }}>Requested</span>
              </div>
              <div className="demo-stat-box" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <FileText size={16} aria-hidden="true" />
                <span>Quarterly expense sheet</span>
                <span className="mono" style={{ marginLeft: "auto", color: "var(--success)" }}>Uploaded</span>
              </div>
            </>
          )}
          {tab === "Tasks" && (
            <>
              <div className="demo-stat-box" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <Check size={16} aria-hidden="true" />
                <span>Connect accounting feed</span>
                <span className="mono" style={{ marginLeft: "auto", color: "var(--success)" }}>Complete</span>
              </div>
              <div className="demo-stat-box" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <Clock size={16} aria-hidden="true" />
                <span>Confirm categories</span>
                <span className="mono" style={{ marginLeft: "auto", color: "var(--warning)" }}>In review</span>
              </div>
            </>
          )}
        </div>
        <div className="demo-note-bar">
          Fictional workspace and sample states only. No real financial data is collected or transmitted.
        </div>
      </section>
    );
  }

  if (kind === "neat") {
    const neatAccent = PROJECT_THEME_CONFIG.neat.accent;
    const lowRate = frequency === "Daily" ? 0.12 : frequency === "Weekly" ? 0.045 : frequency === "Bi-weekly" ? 0.028 : 0.016;
    const highRate = frequency === "Daily" ? 0.17 : frequency === "Weekly" ? 0.065 : frequency === "Bi-weekly" ? 0.04 : 0.024;
    const low = Math.round(area * lowRate).toLocaleString("en-US");
    const high = Math.round(area * highRate).toLocaleString("en-US");

    return (
      <section className="demo-shell" aria-label="Neatline Commercial scope estimator demo">
        <div className="demo-top">
          <span>Neatline / Scope Estimator</span>
          <span>Illustrative calculation</span>
        </div>
        <div className="demo-grid-2">
          <div className="demo-pad">
            <span className="kicker-accent" style={{ color: "var(--case-accent)" }}>
              Facility parameters
            </span>
            <h3>Describe your workspace</h3>
            <div className="field" style={{ marginTop: 18 }}>
              <label htmlFor="neat-area">
                Floor area — {area.toLocaleString("en-US")} sq ft
              </label>
              <input
                id="neat-area"
                type="range"
                min="500"
                max="10000"
                step="100"
                value={area}
                style={{ accentColor: neatAccent, minHeight: 28, padding: 0, border: 0, background: "transparent" }}
                onChange={(e) => {
                  setArea(Number(e.target.value));
                  setSubmitted(false);
                }}
              />
            </div>
            <div className="field" style={{ marginTop: 16 }}>
              <label htmlFor="neat-frequency">Service cadence</label>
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
          </div>
          <div className="demo-side">
            <span className="eyebrow">Illustrative range</span>
            <strong style={{ fontSize: 34, fontFamily: "var(--font-display)", color: neatAccent }}>
              ${low}–${high}
            </strong>
            <span style={{ fontSize: 13, color: "var(--ink-secondary)" }}>
              Per visit · {frequency.toLowerCase()} demo estimate
            </span>
            <button
              type="button"
              className="btn-secondary"
              style={{ marginTop: 8 }}
              onClick={() => setSubmitted((prev) => !prev)}
            >
              <span>{submitted ? "Brief noted locally" : "Preview service brief"}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="demo-note-bar">
          Illustrative calculation only, not a binding quote. Final scope depends on site walkthrough.
        </div>
      </section>
    );
  }

  return (
    <section className="demo-shell" aria-label="Alder Dental Studio appointment window demo">
      <div className="demo-top">
        <span>Alder / Appointment Window Request</span>
        <span>Interactive concept</span>
      </div>
      <div className="demo-grid-2">
        <div className="demo-pad">
          <span className="kicker-accent" style={{ color: "var(--case-accent)" }}>
            Patient enquiry
          </span>
          <h3>Choose a preferred time window.</h3>
          <p>
            Select a part of the day to preview a calm, privacy-first request
            flow that collects zero medical history up front.
          </p>
          <div className="demo-choices" role="group" aria-label="Preferred time window">
            {["Morning", "Afternoon", "Late day"].map((slot) => (
              <button
                type="button"
                key={slot}
                aria-pressed={choice === slot}
                className={`demo-choice-btn ${choice === slot ? "is-selected" : ""}`}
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
            className="btn-primary"
            onClick={() => setSubmitted(true)}
          >
            <span>
              {submitted ? "Preference previewed" : `Preview ${choice.toLowerCase()} request`}
            </span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="demo-side">
          <ShieldCheck size={26} color={PROJECT_THEME_CONFIG.alder.accent} aria-hidden="true" />
          <strong style={{ fontSize: 18, fontFamily: "var(--font-display)" }}>
            Clear, unhurried care.
          </strong>
          <span style={{ fontSize: 14, color: "var(--ink-secondary)", lineHeight: 1.6 }}>
            Requests reflect preferences only, not confirmed clinical bookings.
            No patient data is sent or stored.
          </span>
        </div>
      </div>
    </section>
  );
}
