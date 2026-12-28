import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="footer-note">
              Independent digital studio crafting expressive, high-contrast
              websites, interactive experiences, and modern web applications.
            </p>
          </div>
          <div className="footer-col">
            <span className="eyebrow">Explore</span>
            <Link href="/work">Selected work</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">Studio</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <span className="eyebrow">Collaboration</span>
            <Link href="/contact">
              <span>Start a project brief</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <p className="footer-note">
              Written communication first with working previews and walkthroughs.
              Calls scheduled when they add genuine clarity.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} HK Labs</span>
          <span>Obsidian · Cobalt · Precision Engineering</span>
          <Link href="/contact" className="inline-link">
            <span>Discuss a project</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
