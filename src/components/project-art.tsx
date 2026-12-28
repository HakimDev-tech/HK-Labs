import type { ProjectTheme } from "@/lib/projects";

export function ProjectArt({
  kind,
  large = false,
}: {
  kind: ProjectTheme;
  large?: boolean;
}) {
  return (
    <div
      className={`project-art ${large ? "art-large" : ""}`}
      role="img"
      aria-label={
        kind === "ember"
          ? "Emberline Mechanical industrial schematic graphic study"
          : kind === "slate"
          ? "Slate & Shore Roofing architectural elevation study"
          : kind === "ledger"
          ? "Ledger & Loom financial editorial grid study"
          : kind === "neat"
          ? "Neatline Commercial modular floorplan graphic study"
          : "Alder Dental Studio arched architectural identity study"
      }
    >
      {kind === "ember" && (
        <svg viewBox="0 0 800 500" className="project-art-svg" fill="none">
          <rect width="800" height="500" fill="#222522" />
          {/* Precision grid */}
          <g stroke="#343833" strokeWidth="1">
            <line x1="0" y1="80" x2="800" y2="80" />
            <line x1="0" y1="200" x2="800" y2="200" />
            <line x1="0" y1="320" x2="800" y2="320" />
            <line x1="0" y1="420" x2="800" y2="420" />
            <line x1="160" y1="0" x2="160" y2="500" />
            <line x1="400" y1="0" x2="400" y2="500" />
            <line x1="640" y1="0" x2="640" y2="500" />
          </g>
          {/* Industrial duct louvre array */}
          <g stroke="#E6DFD2" strokeOpacity="0.18" strokeWidth="1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="440"
                y1={110 + i * 18}
                x2="740"
                y2={110 + i * 18}
              />
            ))}
          </g>
          {/* Thermal airflow bands */}
          <rect x="440" y="100" width="300" height="220" stroke="#686C63" strokeWidth="1.2" />
          <rect x="440" y="100" width="72" height="220" fill="#B84426" />
          <circle cx="590" cy="210" r="78" stroke="#E6DFD2" strokeWidth="1.5" />
          <circle cx="590" cy="210" r="50" stroke="#B84426" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="590" y1="118" x2="590" y2="302" stroke="#E6DFD2" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="498" y1="210" x2="682" y2="210" stroke="#E6DFD2" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="590" cy="210" r="8" fill="#E6DFD2" />
          {/* Editorial labels & wordmark */}
          <text x="48" y="50" fill="#B3B0A6" fontFamily="monospace" fontSize="12" letterSpacing="2">
            HVAC / SYSTEM 01 — THERMAL SCHEMATIC
          </text>
          <text x="48" y="218" fill="#F4F1EA" fontFamily="Helvetica, Arial, sans-serif" fontSize="64" fontWeight="700" letterSpacing="-3">
            EMBER
          </text>
          <text x="48" y="276" fill="#F4F1EA" fontFamily="Helvetica, Arial, sans-serif" fontSize="64" fontWeight="700" letterSpacing="-3">
            LINE
          </text>
          <rect x="48" y="302" width="120" height="3" fill="#B84426" />
          <text x="48" y="346" fill="#D5D0C5" fontFamily="monospace" fontSize="13" letterSpacing="2">
            HEATING · COOLING · MAINTENANCE
          </text>
          <text x="48" y="458" fill="#9E9B90" fontFamily="monospace" fontSize="12" letterSpacing="2">
            CONCEPT STUDY / 01
          </text>
          <text x="740" y="458" textAnchor="end" fill="#E6DFD2" fontFamily="monospace" fontSize="12" letterSpacing="2">
            COMFORT, ENGINEERED.
          </text>
        </svg>
      )}

      {kind === "slate" && (
        <svg viewBox="0 0 800 500" className="project-art-svg" fill="none">
          <rect width="800" height="500" fill="#DDD8CE" />
          {/* Architectural horizon */}
          <rect x="0" y="0" width="800" height="295" fill="#D1CEC4" />
          <rect x="0" y="295" width="800" height="205" fill="#C4BFB3" />
          {/* Architectural gable & layered slate elevation */}
          <polygon points="100,400 440,145 780,400" fill="#24332E" />
          <polygon points="100,400 440,145 440,400" fill="#1B2723" />
          {/* Brass flashing ridge */}
          <polyline points="86,410 440,145 794,410" stroke="#9A7C59" strokeWidth="6" fill="none" />
          {/* Shingle course datum lines */}
          <g stroke="#F4F1EA" strokeOpacity="0.16" strokeWidth="1">
            <line x1="360" y1="205" x2="520" y2="205" />
            <line x1="305" y1="245" x2="575" y2="245" />
            <line x1="250" y1="285" x2="630" y2="285" />
            <line x1="195" y1="325" x2="685" y2="325" />
            <line x1="140" y1="365" x2="740" y2="365" />
          </g>
          {/* Architectural elevation callouts */}
          <line x1="440" y1="70" x2="440" y2="132" stroke="#24332E" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="440" cy="70" r="3.5" fill="#9A7C59" />
          <text x="48" y="50" fill="#3B453F" fontFamily="monospace" fontSize="12" letterSpacing="2">
            S&amp;S / ARCHITECTURAL ELEVATION
          </text>
          <text x="48" y="114" fill="#1F2C27" fontFamily="Helvetica, Arial, sans-serif" fontSize="48" fontWeight="600" letterSpacing="-2">
            Slate &amp; Shore
          </text>
          <text x="48" y="160" fill="#7F6443" fontFamily="Georgia, serif" fontSize="34" fontStyle="italic">
            Built to weather time.
          </text>
          <rect x="0" y="400" width="800" height="100" fill="#E8E4DA" />
          <line x1="0" y1="400" x2="800" y2="400" stroke="#9A7C59" strokeWidth="1.5" />
          <text x="48" y="446" fill="#24332E" fontFamily="monospace" fontSize="12" letterSpacing="2">
            PITCH: 36.8° · NATURAL SLATE / STANDING SEAM
          </text>
          <text x="752" y="446" textAnchor="end" fill="#595D54" fontFamily="monospace" fontSize="12" letterSpacing="2">
            STUDY / 02
          </text>
        </svg>
      )}

      {kind === "ledger" && (
        <svg viewBox="0 0 800 500" className="project-art-svg" fill="none">
          <rect width="800" height="500" fill="#F2EFE8" />
          {/* Ledger ruled background */}
          <g stroke="#DDD8CD" strokeWidth="1">
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="48" y1={96 + i * 32} x2="752" y2={96 + i * 32} />
            ))}
            <line x1="420" y1="64" x2="420" y2="448" stroke="#C5BFAF" />
          </g>
          {/* Editorial folio framing */}
          <rect x="48" y="64" width="704" height="384" stroke="#24302B" strokeWidth="1.2" />
          <line x1="48" y1="128" x2="752" y2="128" stroke="#24302B" strokeWidth="1" />
          {/* Balanced statement bars (abstract decorative columns) */}
          <g transform="translate(460, 178)">
            <text x="0" y="0" fill="#595D54" fontFamily="monospace" fontSize="11" letterSpacing="2">
              INDEX / LEDGER BALANCE
            </text>
            <rect x="0" y="28" width="248" height="22" fill="#24302B" />
            <rect x="0" y="66" width="192" height="22" fill="#7D5B3E" />
            <rect x="0" y="104" width="224" height="22" fill="#46524C" />
            <rect x="0" y="142" width="150" height="22" fill="#C4B9A9" />
            <line x1="0" y1="186" x2="248" y2="186" stroke="#24302B" strokeWidth="1" />
            <text x="0" y="208" fill="#595D54" fontFamily="monospace" fontSize="11" letterSpacing="1.5">
              ILLUSTRATIVE STRUCTURE ONLY
            </text>
          </g>
          {/* Monogram seal */}
          <circle cx="110" cy="196" r="38" stroke="#7D5B3E" strokeWidth="1.2" />
          <text x="110" y="206" textAnchor="middle" fill="#24302B" fontFamily="Georgia, serif" fontSize="24">
            L&amp;L
          </text>
          <text x="72" y="102" fill="#595D54" fontFamily="monospace" fontSize="12" letterSpacing="2">
            LEDGER &amp; LOOM / ADVISORY &amp; BOOKKEEPING
          </text>
          <text x="728" y="102" textAnchor="end" fill="#7D5B3E" fontFamily="monospace" fontSize="12" letterSpacing="2">
            STUDY / 03
          </text>
          <text x="72" y="318" fill="#1E2824" fontFamily="Helvetica, Arial, sans-serif" fontSize="54" fontWeight="600" letterSpacing="-2.5">
            Ledger
          </text>
          <text x="72" y="374" fill="#7D5B3E" fontFamily="Georgia, serif" fontSize="52" fontStyle="italic">
            &amp; Loom
          </text>
          <text x="72" y="422" fill="#595D54" fontFamily="monospace" fontSize="12" letterSpacing="2">
            CLARITY IN EVERY NUMBER.
          </text>
        </svg>
      )}

      {kind === "neat" && (
        <svg viewBox="0 0 800 500" className="project-art-svg" fill="none">
          <rect width="800" height="500" fill="#153831" />
          {/* Modular facility zone blueprint */}
          <g stroke="#2B594F" strokeWidth="1">
            <rect x="44" y="44" width="712" height="412" />
            <line x1="396" y1="44" x2="396" y2="456" />
            <line x1="44" y1="252" x2="756" y2="252" />
          </g>
          {/* Zone blocks */}
          <rect x="424" y="72" width="144" height="152" fill="#1E4B42" stroke="#6F9A8A" strokeWidth="1.2" />
          <rect x="584" y="72" width="144" height="152" fill="#B9CF6F" />
          <rect x="424" y="280" width="304" height="148" fill="#1A423A" stroke="#6F9A8A" strokeWidth="1.2" />
          {/* Zone markings */}
          <text x="442" y="102" fill="#CEDBD3" fontFamily="monospace" fontSize="11" letterSpacing="1.5">
            ZONE A / LOBBY
          </text>
          <text x="602" y="102" fill="#153831" fontFamily="monospace" fontSize="11" fontWeight="700" letterSpacing="1.5">
            ZONE B / ACTIVE
          </text>
          <text x="602" y="198" fill="#153831" fontFamily="Helvetica, Arial, sans-serif" fontSize="34" fontWeight="700" letterSpacing="-1.5">
            04×
          </text>
          <g stroke="#B9CF6F" strokeOpacity="0.45" strokeWidth="1.5">
            <line x1="452" y1="322" x2="700" y2="322" />
            <line x1="452" y1="354" x2="640" y2="354" />
            <line x1="452" y1="386" x2="680" y2="386" />
          </g>
          <text x="452" y="306" fill="#CEDBD3" fontFamily="monospace" fontSize="11" letterSpacing="1.5">
            SCHEDULE MATRIX / RECURRING CARE
          </text>
          {/* Left editorial identity */}
          <text x="72" y="92" fill="#B9CF6F" fontFamily="monospace" fontSize="12" letterSpacing="2">
            COMMERCIAL CARE / 04
          </text>
          <text x="72" y="198" fill="#F4F7F1" fontFamily="Helvetica, Arial, sans-serif" fontSize="64" fontWeight="700" letterSpacing="-3">
            neatline
          </text>
          <rect x="72" y="218" width="164" height="3" fill="#B9CF6F" />
          <text x="72" y="328" fill="#CEDBD3" fontFamily="Helvetica, Arial, sans-serif" fontSize="22" fontWeight="500" letterSpacing="-0.5">
            Space, kept in order.
          </text>
          <text x="72" y="366" fill="#9BB5AA" fontFamily="monospace" fontSize="12" letterSpacing="1.5">
            OFFICES · CLINICS · STUDIOS
          </text>
          <text x="72" y="424" fill="#9BB5AA" fontFamily="monospace" fontSize="12" letterSpacing="2">
            CONCEPT STUDY / 04
          </text>
        </svg>
      )}

      {kind === "alder" && (
        <svg viewBox="0 0 800 500" className="project-art-svg" fill="none">
          <rect width="800" height="500" fill="#ECE4D8" />
          {/* Quiet architectural arch threshold */}
          <path
            d="M470 500 V195 C470 112 536 52 616 52 C696 52 762 112 762 195 V500 Z"
            fill="#C9A089"
            fillOpacity="0.45"
          />
          <path
            d="M506 500 V212 C506 146 555 96 616 96 C677 96 726 146 726 212 V500 Z"
            fill="#3B4B43"
          />
          <line x1="616" y1="96" x2="616" y2="500" stroke="#ECE4D8" strokeOpacity="0.2" strokeWidth="1" />
          {/* Horizontal datum lines */}
          <line x1="48" y1="360" x2="430" y2="360" stroke="#9B968A" strokeWidth="1" />
          <line x1="48" y1="88" x2="430" y2="88" stroke="#CFC6B9" strokeWidth="1" />
          {/* Calm typography */}
          <text x="48" y="64" fill="#595D54" fontFamily="monospace" fontSize="12" letterSpacing="2">
            ALDER / DENTAL STUDIO
          </text>
          <text x="48" y="232" fill="#2C3832" fontFamily="Georgia, serif" fontSize="82" fontStyle="italic" letterSpacing="-2">
            alder
          </text>
          <text x="52" y="274" fill="#8C5238" fontFamily="monospace" fontSize="13" letterSpacing="3">
            PREVENTIVE &amp; RESTORATIVE CARE
          </text>
          <text x="48" y="400" fill="#3D403A" fontFamily="Helvetica, Arial, sans-serif" fontSize="18" fontWeight="400">
            A calmer standard of modern dental care.
          </text>
          <text x="48" y="444" fill="#595D54" fontFamily="monospace" fontSize="12" letterSpacing="2">
            CONCEPT STUDY / 05
          </text>
          <circle cx="616" cy="252" r="34" stroke="#ECE4D8" strokeWidth="1.2" strokeOpacity="0.65" />
          <circle cx="616" cy="252" r="6" fill="#C9A089" />
        </svg>
      )}
    </div>
  );
}
