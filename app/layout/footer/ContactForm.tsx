"use client";

import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CONTACT } from "../shared/nav-links";
import { openEmailDraft } from "./open-email-draft";

type NewsletterStatus = "idle" | "saving" | "saved" | "failed";

// Pages whose design has no "Get in touch" section above the footer.
const PAGES_WITHOUT_CONTACT_FORM = ["/team"];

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
  "w-full rounded-xl border border-yep-ink bg-white px-4 py-2.5 text-sm text-yep-ink placeholder:text-yep-ink/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-yep-navy";

export default function ContactForm() {
  const pathname = usePathname();
  const [opened, setOpened] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<NewsletterStatus>("idle");

  async function joinNewsletter(signup: { email: string; name: string; role: string }) {
    setNewsletterStatus("saving");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signup),
        keepalive: true,
      });
      setNewsletterStatus(response.ok ? "saved" : "failed");
    } catch {
      setNewsletterStatus("failed");
    }
  }

  /**
   * TEMPORARY: there's no backend yet, so SEND opens the visitor's email app
   * with the message pre-filled, addressed to CONTACT.email.
   * TODO: when the team picks a real service (e.g. a Next.js route handler + an email API,
   * or Formspree), replace the body of this function with a fetch() to it.
   *
   * Newsletter signups go straight to the spreadsheet (lib/README-newsletter.md), so they
   * count even if the visitor never sends the email. The email's newsletter line is a
   * backup for when saving fails.
   */
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const role = String(data.get("role"));
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const message = String(data.get("message"));
    const wantsNewsletter = data.has("newsletter");

    const subject = `Website inquiry from ${name} (${role})`;
    const newsletterLine = wantsNewsletter ? "\n\nNewsletter: Yes, please add this email to the newsletter." : "";
    const body = `${message}\n\n—\n${name}\n${email}\n${role}${newsletterLine}`;

    if (wantsNewsletter) void joinNewsletter({ email, name, role });
    else setNewsletterStatus("idle");

    openEmailDraft(`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setOpened(true);
  }

  if (pathname && PAGES_WITHOUT_CONTACT_FORM.includes(pathname)) return null;

  return (
    <section aria-labelledby="contact-heading" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-[1fr_2fr] md:gap-12 md:px-12 md:py-24">
        <h2
          id="contact-heading"
          className="text-2xl font-bold uppercase tracking-tight text-yep-ink md:text-right md:text-3xl lg:pr-12"
        >
          Get in touch!
        </h2>

        <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-3">
          {/* Labels are visually hidden because the design uses placeholder text,
              but screen readers still need them. */}
          <label htmlFor="contact-role" className="sr-only">I am a…</label>
          <div className="relative w-fit">
            <select
              id="contact-role"
              name="role"
              required
              defaultValue=""
              className={`${fieldClass} appearance-none pr-10 invalid:text-yep-ink/80`}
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
              className="pointer-events-none absolute right-4 top-1/2 size-3.5 -translate-y-1/2"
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
            rows={5}
            placeholder="Message"
            className={`${fieldClass} resize-y`}
          />

          <div className="mt-1 text-sm text-yep-ink">
            <p className="text-xs text-yep-ink/80">
              Our newsletter shares YEP news and program updates.
            </p>
            <label htmlFor="contact-newsletter" className="mt-2 flex w-fit cursor-pointer items-center gap-2.5">
              <input
                id="contact-newsletter"
                name="newsletter"
                type="checkbox"
                className="size-4 shrink-0 cursor-pointer rounded accent-yep-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy"
              />
              Check if you&rsquo;d like to be added to the newsletter
            </label>
            <p role="status" className="mt-2 text-xs text-yep-ink/70 empty:hidden">
              {newsletterStatus === "saved" && "You’re on the newsletter list!"}
              {newsletterStatus === "failed" &&
                "We couldn’t add you to the newsletter automatically. Send the email that opened and we’ll add you from there."}
            </p>
          </div>

          <div className="mt-2 flex flex-col-reverse items-end gap-3 sm:flex-row sm:items-center sm:justify-end">
            {opened && (
              <p role="status" className="text-xs text-yep-ink/70">
                Your email app should open with your message. If it didn&rsquo;t, email us at{" "}
                <a href={`mailto:${CONTACT.email}`} className="underline">
                  {CONTACT.email}
                </a>
                .
              </p>
            )}
            <button
              type="submit"
              className="rounded-lg border border-yep-ink bg-yep-yellow-300 px-5 py-2 text-sm font-medium uppercase tracking-wide text-yep-ink transition hover:-translate-y-0.5 hover:bg-yep-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
