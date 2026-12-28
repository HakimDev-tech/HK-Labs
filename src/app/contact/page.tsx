import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Prepare an asynchronous project brief for HK Labs. Written-first workflow for websites, redesigns, and web applications.",
};

export default function Contact() {
  return (
    <>
      <section className="page-wrap-wide page-intro">
        <div>
          <span className="eyebrow">Contact / Project enquiries</span>
          <h1>
            Start with
            <br />
            <em>the brief.</em>
          </h1>
          <p>
            Outline what you are building or improving. A concise, honest
            overview is enough to begin defining scope and next steps.
          </p>
        </div>
        <div className="intro-aside">
          Written-first communication.
          <br />
          No mandatory discovery call.
          <br />
          Previews &amp; recorded walkthroughs.
        </div>
      </section>

      <section className="page-wrap-wide contact-layout">
        <aside className="contact-aside">
          <h2>Good digital work starts with a clear problem.</h2>
          <p>
            Include whatever context you already have: what the business offers,
            who visits the site, and what is not working today. Open questions
            are completely fine.
          </p>
          <p>
            Once live email delivery is enabled, enquiries receive a direct
            written reply with clarifying questions and a proposed direction.
          </p>
          <div className="contact-details">
            <div className="contact-detail-row">
              <span>Response format</span>
              <strong>Written</strong>
            </div>
            <div className="contact-detail-row">
              <span>Walkthroughs</span>
              <strong>Email + recorded preview</strong>
            </div>
            <div className="contact-detail-row">
              <span>Meetings</span>
              <strong>Optional</strong>
            </div>
            <div className="contact-detail-row">
              <span>Form mode</span>
              <strong>Local brief builder</strong>
            </div>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
