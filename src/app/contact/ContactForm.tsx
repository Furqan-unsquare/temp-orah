"use client";

import { useState, type FormEvent } from "react";
import { PillButton } from "@/components/ui/PillButton";
import styles from "./contact.module.css";

type Props = {
  services: string[];
  email: string;
  submitLabel: string;
  successMessage: string;
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

/** Optional form backend (e.g. https://formspree.io/f/xxxx). Without it, the form hands off to the visitor's email app. */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export function ContactForm({ services, email, submitLabel, successMessage }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // honeypot: bots fill hidden fields

    const name = `${data.firstName} ${data.lastName}`.trim();

    if (ENDPOINT) {
      setStatus("sending");
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email: data.email, service: data.service, message: data.message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `New enquiry${data.service ? ` — ${data.service}` : ""} from ${name}`;
    const body = `Name: ${name}\nEmail: ${data.email}\nService: ${data.service || "—"}\n\n${data.message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} data-reveal="up" data-threshold="0">
      <div className={styles.pair}>
        <label className={styles.field}>
          <span className={styles.label}>First name</span>
          <input className={styles.input} name="firstName" type="text" autoComplete="given-name" placeholder="Jane" required />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Last name</span>
          <input className={styles.input} name="lastName" type="text" autoComplete="family-name" placeholder="Doe" required />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>Your email ID</span>
        <input className={styles.input} name="email" type="email" autoComplete="email" placeholder="jane@company.com" required />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>What can we create together?</span>
        <span className={styles.selectWrap}>
          <select className={`${styles.input} ${styles.select}`} name="service" defaultValue="">
            <option value="" disabled>
              Select services
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </span>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Tell us about your project</span>
        <textarea
          className={`${styles.input} ${styles.textarea}`}
          name="message"
          rows={5}
          placeholder="A little about the project, timeline and budget…"
          required
        />
      </label>

      {/* Honeypot — hidden from people and assistive tech */}
      <input className={styles.honeypot} name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className={styles.submit}>
        <PillButton label={status === "sending" ? "Sending…" : submitLabel} type="submit" disabled={status === "sending"} />
        <p className={styles.status} role="status" aria-live="polite">
          {status === "sent" && successMessage}
          {status === "mailto" && `Your email app should open with the message ready — or write to ${email}.`}
          {status === "error" && `Something went wrong. Please try again, or email ${email}.`}
        </p>
      </div>
    </form>
  );
}
