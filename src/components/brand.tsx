import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  const frameStroke = light ? "#5A5D55" : "#3D403A";
  const glyphFill = light ? "#F4F1EA" : "#181A17";
  const boxFill = light ? "#222521" : "#181A17";
  const innerGlyph = "#F4F1EA";

  return (
    <Link
      href="/"
      aria-label="HK Labs home"
      className={`brand ${light ? "brand-light" : ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="brand-mark"
        fill="none"
      >
        <rect width="36" height="36" fill={boxFill} />
        <rect
          x="3"
          y="3"
          width="30"
          height="30"
          stroke={frameStroke}
          strokeWidth="1"
        />
        <rect x="3" y="3" width="6" height="1.5" fill="#B84426" />
        <path
          d="M8.5 10.5h3.2v6.1h5.2v-6.1h3.2v15h-3.2v-6.2h-5.2v6.2H8.5v-15Z"
          fill={innerGlyph}
        />
        <path
          d="M22.2 10.5h3v6.4l3.9-6.4h3.5l-4.8 7.3 5 7.7h-3.6l-4-6.4v6.4h-3v-15Z"
          fill={glyphFill === "#181A17" ? innerGlyph : glyphFill}
        />
      </svg>
      <span className="brand-wordmark">
        <span>HK</span>
        <span className="brand-tick" aria-hidden="true" />
        <span>LABS</span>
      </span>
    </Link>
  );
}
