"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

export function ContactForm() {
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const honeypot = form.elements.namedItem("website_confirm") as HTMLInputElement;
    if (honeypot?.value) return;

    const data = new FormData(form);
    const lines = [
      "HK Labs — Project enquiry",
      "",
      `Name / business: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Website: ${data.get("website") || "Not provided"}`,
      `Project type: ${data.get("type")}`,
      `Estimated budget: ${data.get("budget") || "To be discussed"}`,
      `Desired timeframe: ${data.get("timeframe") || "Flexible"}`,
      "",
      String(data.get("description") || ""),
    ];
    setCopied(false);
    setCopyError(false);
    setSummary(lines.join("\n"));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website_confirm">Leave this field empty</label>
        <input
          id="website_confirm"
          name="website_confirm"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name / business *</label>
          <input
            id="name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Alex Morgan · Northfield Co."
          />
        </div>

        <div className="field">
          <label htmlFor="email">Work email *</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={180}
            autoComplete="email"
            placeholder="you@company.com"
          />
        </div>

        <div className="field full">
          <label htmlFor="website">Current website</label>
          <input
            id="website"
            name="website"
            type="url"
            maxLength={300}
            placeholder="https://yourcompany.com"
          />
        </div>

        <div className="field">
          <label htmlFor="type">Project type *</label>
          <select id="type" name="type" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            <option>Website design &amp; development</option>
            <option>Website redesign</option>
            <option>Landing page</option>
            <option>Interactive web experience</option>
            <option>Custom web application</option>
            <option>Maintenance &amp; support</option>
            <option>Not sure yet</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="budget">Estimated budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">To be discussed</option>
            <option>$2,500–$5,000</option>
            <option>$5,000–$10,000</option>
            <option>$10,000–$20,000</option>
            <option>$20,000+</option>
            <option>Ongoing retainer</option>
          </select>
        </div>

        <div className="field full">
          <label htmlFor="timeframe">Desired timeframe</label>
          <select id="timeframe" name="timeframe" defaultValue="">
            <option value="">Flexible</option>
            <option>As soon as practical</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>3+ months</option>
          </select>
        </div>

        <div className="field full">
          <label htmlFor="description">Project brief *</label>
          <textarea
            id="description"
            name="description"
            required
            minLength={20}
            maxLength={4000}
            placeholder="Share a brief overview of your business, what is not working today, and what a successful outcome would look like…"
          />
          <small>
            20–4,000 characters. Please avoid sharing passwords or sensitive
            personal records.
          </small>
        </div>
      </div>

      <div className="form-actions">
        <button className="button-primary" type="submit">
          Prepare enquiry brief
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p className="form-note">
          This form formats your enquiry locally in your browser. It does not
          transmit, email, or store your data on a server. Live delivery is
          inactive until an email provider is configured.
        </p>
      </div>

      {summary && (
        <div className="form-status" role="status" aria-live="polite">
          <strong>No message has been sent.</strong>
          <p>
            Review your formatted brief below, copy it, and send it from your
            preferred email client.
          </p>
          <pre>{summary}</pre>
          <button type="button" className="text-link" onClick={copy}>
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            {copied ? "Copied to clipboard" : "Copy enquiry text"}
          </button>
          {copyError && (
            <p className="form-error">
              Unable to access the clipboard automatically. Select and copy the
              text above manually.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
