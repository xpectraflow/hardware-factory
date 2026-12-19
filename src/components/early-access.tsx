"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Pencil } from "lucide-react";
import { CopyButton } from "./copy-button";
import styles from "./early-access.module.css";

export const contactEmail = "arush@xpectraflow.com";

const reviews = [
  "Engineering change (ECO) review",
  "Test-run comparison",
  "Recurring issue disposition",
  "Bring-up handoff",
  "Verification plan",
  "Something else",
];
const frequencies = ["Weekly", "A few times a month", "Every build", "Not sure"];

type Request = { name: string; email: string; company: string; role: string; review: string; frequency: string; notes: string };

export function composeRequest(request: Request) {
  const subject = `Early access: ${request.review} — ${request.company}`;
  const body = [
    "Hi Arush,",
    "",
    "We'd like a design-partner slot.",
    "",
    `Name: ${request.name}`,
    `Work email: ${request.email}`,
    `Company: ${request.company}`,
    `Role: ${request.role}`,
    `Review we repeat: ${request.review}`,
    `How often: ${request.frequency || "Not specified"}`,
    `Notes: ${request.notes.trim() || "—"}`,
    "",
    "No files attached. We'll agree an NDA before sharing any records.",
  ].join("\n");
  const q = (value: string) => encodeURIComponent(value);
  return {
    subject,
    body,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${q(subject)}&body=${q(body)}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${contactEmail}&subject=${q(subject)}&body=${q(body)}`,
    mailto: `mailto:${contactEmail}?subject=${q(subject)}&body=${q(body)}`,
    text: `To: ${contactEmail}\nSubject: ${subject}\n\n${body}`,
  };
}

export function EarlyAccess() {
  const [request, setRequest] = useState<Request | null>(null);
  const readyHeading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("website")) return; // Honeypot left empty by people.
    const value = (key: string) => String(data.get(key) ?? "").trim();
    setRequest({ name: value("name"), email: value("email"), company: value("company"), role: value("role"), review: value("review"), frequency: value("frequency"), notes: value("notes") });
    requestAnimationFrame(() => readyHeading.current?.focus());
  }

  const email = request && composeRequest(request);

  return (
    <div className={styles.panel}>
      <form ref={form} className={styles.form} onSubmit={submit} hidden={!!request} aria-labelledby="early-access-form-title">
        <h3 id="early-access-form-title">Request a design-partner slot</h3>
        <div className={styles.grid}>
          <label>Name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={120} /></label>
          <label>Company<input name="company" autoComplete="organization" required maxLength={80} /></label>
          <label>Role<input name="role" autoComplete="organization-title" required maxLength={80} placeholder="Sustaining engineer" /></label>
          <label>Review you repeat
            <select name="review" required defaultValue="">
              <option value="" disabled>Choose one</option>
              {reviews.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>How often <span>Optional</span>
            <select name="frequency" defaultValue="">
              <option value="">Choose one</option>
              {frequencies.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className={styles.wide}>What slows it down? <span>Optional</span>
            <textarea name="notes" rows={3} maxLength={600} placeholder="Finding the right rev, re-running scripts, chasing the reviewer… No technical data here." />
          </label>
          <label className={styles.trap} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" className="btn btn-primary">Continue to email <ArrowRight size={16} aria-hidden="true" /></button>
        <p className={styles.fine}>You send it from your own email. Nothing leaves this page before that. <Link href="/privacy">Privacy</Link></p>
      </form>

      {email && (
        <div className={styles.ready} role="region" aria-labelledby="early-access-ready-title">
          <h3 id="early-access-ready-title" ref={readyHeading} tabIndex={-1}>Your request is ready.</h3>
          <p>Send it from the email you use at work. We reply within one business day.</p>
          <div className={styles.senders}>
            <a className="btn btn-primary" href={email.gmail} target="_blank" rel="noopener noreferrer">Gmail <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="btn btn-secondary" href={email.outlook} target="_blank" rel="noopener noreferrer">Outlook <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="btn btn-secondary" href={email.mailto}><Mail size={15} aria-hidden="true" />Mail app</a>
            <CopyButton text={email.text} label="Copy request" className="btn btn-secondary" />
          </div>
          <pre className={styles.preview} aria-label="Email preview"><strong>To:</strong> {contactEmail}{"\n"}<strong>Subject:</strong> {email.subject}{"\n\n"}{email.body}</pre>
          <button type="button" className={styles.edit} onClick={() => { setRequest(null); requestAnimationFrame(() => form.current?.querySelector("input")?.focus()); }}>
            <Pencil size={14} aria-hidden="true" />Edit details
          </button>
        </div>
      )}
    </div>
  );
}
