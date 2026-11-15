"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "../shared/nav-links";
import styles from "./ContactForm.module.css";

// Options for the "I am a..." dropdown. Confirm the list with the YEP team.
const ROLES = [
  "High school student",
  "College student",
  "Parent / guardian",
  "Partner / sponsor",
  "Other",
];

// Shared look for the rounded, outlined inputs in the design.
const fieldClass =
  "w-full rounded-2xl border border-yep-ink bg-white px-5 py-3 text-base text-yep-ink placeholder:text-yep-ink/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-yep-navy";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);
  const isApplications = usePathname() === "/applications";

  /**
   * TEMPORARY: there's no backend yet, so SEND opens the visitor's email app
   * with the message pre-filled, addressed to CONTACT.email.
   * TODO: when the team picks a real service (e.g. a Next.js route handler + an email API,
   * or Formspree), replace the body of this function with a fetch() to it.
   */
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const role = String(data.get("role"));
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const message = String(data.get("message"));

    const subject = `Website inquiry from ${name} (${role})`;
    const body = `${message}\n\n—\n${name}\n${email}\n${role}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <section aria-labelledby="contact-heading" className={`bg-white ${isApplications ? styles.applications : ""}`}>
      <div className={`mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-[1fr_2fr] md:px-12 md:py-24 ${isApplications ? styles.content : ""}`}>
        <div>
          <h2
            id="contact-heading"
            className="text-3xl font-bold uppercase tracking-tight text-yep-ink md:text-right md:text-4xl lg:pr-16"
          >
            Get in touch!
          </h2>
          {isApplications && (
            <div className={styles.description}>
              <p>Please email us with any questions at <a href="mailto:pvd.outreach@yepprogram.org">pvd.outreach@yepprogram.org</a>.</p>
              <p>If you would like to join our mailing list for more updates and monthly newsletters, please fill out our contact form!</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex max-w-3xl flex-col gap-4">
          {/* Labels are visually hidden because the design uses placeholder text,
              but screen readers still need them. */}
          <label htmlFor="contact-role" className="sr-only">I am a…</label>
          <div className="relative w-fit">
            <select
              id="contact-role"
              name="role"
              required
              defaultValue=""
              className={`${fieldClass} appearance-none pr-12 invalid:text-yep-ink/80`}
            >
              <option value="" disabled>
                I am a…
              </option>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <label htmlFor="contact-name" className="sr-only">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Name"
            className={`${fieldClass} md:max-w-md`}
          />

          <label htmlFor="contact-email" className="sr-only">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            className={`${fieldClass} md:max-w-md`}
          />

          <label htmlFor="contact-message" className="sr-only">Message</label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            placeholder="Message"
            className={`${fieldClass} resize-y`}
          />

          <div className="flex flex-col-reverse items-end gap-3 sm:flex-row sm:items-center sm:justify-end">
            {opened && (
              <p role="status" className="text-sm text-yep-ink/70">
                Your email app should open with your message. If it didn&rsquo;t, email us at{" "}
                <a href={`mailto:${CONTACT.email}`} className="underline">
                  {CONTACT.email}
                </a>
                .
              </p>
            )}
            <button
              type="submit"
              className="rounded-lg border border-yep-ink bg-yep-yellow-300 px-6 py-2 text-base font-medium uppercase text-yep-ink transition hover:-translate-y-0.5 hover:bg-yep-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
