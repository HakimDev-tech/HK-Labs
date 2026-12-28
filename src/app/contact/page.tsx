import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Prepare an asynchronous project brief for HK Labs. Written-first workflow for websites, redesigns, and web applications.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — HK Labs",
    description:
      "Prepare a structured, local-only project brief for HK Labs.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-wrap-wide page-hero">
        <div>
          <span className="kicker-accent">
            <span className="kicker-dot" aria-hidden="true" />
            Contact / Enquiries
          </span>
          <h1>
            Start with <span className="text-cobalt">the brief.</span>
          </h1>
          <p>
            Outline what you are building or redesigning. A concise, honest
            description is enough to establish scope and next steps.
          </p>
        </div>
        <div className="page-aside">
          Written-first communication
          <br />
          No mandatory intro call
          <br />
          Local brief builder (honest mode)
        </div>
      </section>

      <section className="page-wrap-wide contact-grid">
        <aside className="contact-aside">
          <h2>Strong digital work starts with a clear problem.</h2>
          <p>
            Share whatever context you have today: what your business does, who
            your audience is, and what feels outdated or frustrating about your
            current site.
          </p>
          <p>
            Until a live email provider is connected, this form formats your
            message locally so you can review and copy it cleanly without
            transmitting any data.
          </p>
          <div className="contact-meta-list">
            <div className="contact-meta-row">
              <span>Response format</span>
              <strong>Written</strong>
            </div>
            <div className="contact-meta-row">
              <span>Previews</span>
              <strong>Live links &amp; walkthroughs</strong>
            </div>
            <div className="contact-meta-row">
              <span>Calls</span>
              <strong>Optional</strong>
            </div>
            <div className="contact-meta-row">
              <span>Submission</span>
              <strong>Local only</strong>
            </div>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
