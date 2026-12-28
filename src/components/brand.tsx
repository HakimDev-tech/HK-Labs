import Link from "next/link";
export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" aria-label="HK Labs home" className={`brand ${light ? "brand-light" : ""}`}>
    <svg aria-hidden="true" viewBox="0 0 36 36" className="brand-mark"><path d="M3 3h13v5H8v8h8v5H8v12H3zM20 3h5v12l7-12h5l-8 14 8 16h-6l-6-12v12h-5z" fill="currentColor"/><path d="M3 3h30v30H3z" fill="none" stroke="currentColor" strokeWidth="1"/></svg>
    <span>HK<span className="brand-divider">/</span>LABS</span>
  </Link>;
}
