import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" aria-label="HK Labs home" className="brand">
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="brand-mark"
        fill="none"
      >
        <rect width="36" height="36" rx="8" fill="#131823" />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="7.25"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        {/* Crisp H with cobalt crossbar */}
        <rect x="7.5" y="10" width="3" height="16" rx="1" fill="#F2F5FA" />
        <rect x="13.5" y="10" width="3" height="16" rx="1" fill="#F2F5FA" />
        <rect x="9.5" y="16.6" width="5" height="2.8" fill="#2F6BFF" />
        {/* Clearly separated K */}
        <rect x="20" y="10" width="3" height="16" rx="1" fill="#F2F5FA" />
        <path
          d="M23 17.6L28.2 10H31.8L26 18L32 26H28.3L23 18.4Z"
          fill="#F2F5FA"
        />
      </svg>
      <span className="brand-wordmark">
        <span>HK</span>
        <span className="brand-dot" aria-hidden="true" />
        <span>LABS</span>
      </span>
    </Link>
  );
}
