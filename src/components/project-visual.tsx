import { PROJECT_THEME_CONFIG, type ProjectTheme } from "@/lib/projects";

export function ProjectVisual({
  kind,
  large = false,
}: {
  kind: ProjectTheme;
  large?: boolean;
}) {
  return (
    <div
      className={`pvis pvis-${kind} ${large ? "pvis-large" : ""}`}
      role="img"
      aria-label={
        kind === "ember"
          ? "Emberline Mechanical interactive service interface preview"
          : kind === "slate"
          ? "Slate & Shore Roofing finish comparison interface preview"
          : kind === "ledger"
          ? "Ledger & Loom bookkeeping client workspace preview"
          : kind === "neat"
          ? "Neatline Commercial facilities scoping interface preview"
          : "Alder Dental Studio patient booking interface preview"
      }
    >
      <div className="pvis-chrome">
        <span className="pvis-badge">
          {kind === "ember" && "01 · HVAC SYSTEMS"}
          {kind === "slate" && "02 · MATERIAL FINISHES"}
          {kind === "ledger" && "03 · CLIENT WORKSPACE"}
          {kind === "neat" && "04 · SCOPE PLANNER"}
          {kind === "alder" && "05 · PATIENT CARE"}
        </span>
        <span>CONCEPT UI</span>
      </div>

      {kind === "ember" && (
        <div className="pvis-mock">
          <div className="pvis-mock-head">
            <span className="pvis-mock-title">Service Dispatch Flow</span>
            <span className="pvis-pill pvis-pill-active">Step 01 / 02</span>
          </div>
          <div className="pvis-mock-pills">
            <span className="pvis-pill pvis-pill-active">Cooling</span>
            <span className="pvis-pill">Heating</span>
            <span className="pvis-pill">Maintenance</span>
          </div>
          <div className="pvis-bars">
            <div className="pvis-bar-row">
              <span>Coverage</span>
              <div className="pvis-bar-track">
                <div
                  className="pvis-bar-fill"
                  style={{ width: "86%", background: "linear-gradient(90deg,#2F6BFF,#7DD3FC)" }}
                />
              </div>
            </div>
            <div className="pvis-bar-row">
              <span>Thermal</span>
              <div className="pvis-bar-track">
                <div
                  className="pvis-bar-fill"
                  style={{
                    width: "68%",
                    background: `linear-gradient(90deg,${PROJECT_THEME_CONFIG.ember.accent},#FDE68A)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {kind === "slate" && (
        <div className="pvis-mock">
          <div className="pvis-mock-head">
            <span className="pvis-mock-title">Surface Finish Compare</span>
            <span className="pvis-pill">Study 024</span>
          </div>
          <div className="pvis-metrics">
            <div className="pvis-metric">
              <span>Material</span>
              <strong>Natural Slate</strong>
            </div>
            <div className="pvis-metric">
              <span>Tone</span>
              <strong>Storm Grey</strong>
            </div>
            <div className="pvis-metric">
              <span>Trim</span>
              <strong>Brushed Brass</strong>
            </div>
          </div>
          <div className="pvis-bar-track" style={{ height: 8 }}>
            <div
              className="pvis-bar-fill"
              style={{
                width: "58%",
                background: `linear-gradient(90deg,${PROJECT_THEME_CONFIG.slate.ogSecondary},${PROJECT_THEME_CONFIG.slate.accent})`,
              }}
            />
          </div>
        </div>
      )}

      {kind === "ledger" && (
        <div className="pvis-mock">
          <div className="pvis-mock-head">
            <span className="pvis-mock-title">Monthly Close Hub</span>
            <span className="pvis-pill pvis-pill-active">Illustrative</span>
          </div>
          <div className="pvis-metrics">
            <div className="pvis-metric">
              <span>Status</span>
              <strong>On Schedule</strong>
            </div>
            <div className="pvis-metric">
              <span>Docs</span>
              <strong>02 Ready</strong>
            </div>
            <div className="pvis-metric">
              <span>Tasks</span>
              <strong>01 Review</strong>
            </div>
          </div>
          <div className="pvis-bars">
            <div className="pvis-bar-row">
              <span>Reconciled</span>
              <div className="pvis-bar-track">
                <div
                  className="pvis-bar-fill"
                  style={{
                    width: "82%",
                    background: `linear-gradient(90deg,${PROJECT_THEME_CONFIG.ledger.accent},#93C5FD)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {kind === "neat" && (
        <div className="pvis-mock">
          <div className="pvis-mock-head">
            <span className="pvis-mock-title">Facility Scope Builder</span>
            <span className="pvis-pill pvis-pill-active">Live Calc</span>
          </div>
          <div className="pvis-mock-pills">
            <span className="pvis-pill">2,400 sq ft</span>
            <span className="pvis-pill pvis-pill-active">Weekly</span>
            <span className="pvis-pill">Office Suite</span>
          </div>
          <div className="pvis-bars">
            <div className="pvis-bar-row">
              <span>Coverage</span>
              <div className="pvis-bar-track">
                <div
                  className="pvis-bar-fill"
                  style={{
                    width: "74%",
                    background: `linear-gradient(90deg,${PROJECT_THEME_CONFIG.neat.ogSecondary},${PROJECT_THEME_CONFIG.neat.accent})`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {kind === "alder" && (
        <div className="pvis-mock">
          <div className="pvis-mock-head">
            <span className="pvis-mock-title">Calm Visit Scheduling</span>
            <span className="pvis-pill">No Data Stored</span>
          </div>
          <div className="pvis-mock-pills">
            <span className="pvis-pill pvis-pill-active">Morning</span>
            <span className="pvis-pill">Afternoon</span>
            <span className="pvis-pill">Late Day</span>
          </div>
          <div className="pvis-metrics">
            <div className="pvis-metric">
              <span>Tone</span>
              <strong>Approachable</strong>
            </div>
            <div className="pvis-metric">
              <span>Contrast</span>
              <strong>WCAG AA</strong>
            </div>
            <div className="pvis-metric">
              <span>Flow</span>
              <strong>1-Step Pref</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
