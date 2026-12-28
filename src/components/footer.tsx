import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <Brand light />
            <p className="footer-note">
              Independent digital studio designing and engineering clear,
              dependable websites and web applications for growing businesses.
            </p>
          </div>
          <div className="footer-col">
            <span className="eyebrow">Navigation</span>
            <Link href="/work">Selected work</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">Studio</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <span className="eyebrow">Working approach</span>
            <Link href="/contact">
              Start a project enquiry
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <p className="footer-note">
              Written communication by default with recorded walkthroughs and
              direct delivery. Calls available when helpful.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} HK Labs</span>
          <span>Design intelligence · Technical precision</span>
          <Link href="/contact">Discuss a brief ↗</Link>
        </div>
      </div>
    </footer>
  );
}
