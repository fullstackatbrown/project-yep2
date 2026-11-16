import ContactForm from "./ContactForm";
import { CONTACT } from "../shared/nav-links";

// "Get in touch" form + footer bar. Appears at the bottom of every page (it's mounted in app/layout.tsx).
export default function Footer() {
  return (
    <>
      <ContactForm />

      <footer className="bg-linear-to-b from-white to-yep-yellow-300 text-xs text-yep-ink md:text-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 pb-8 pt-16 md:flex-row md:items-end md:justify-between md:px-12 md:pb-10 md:pt-24">
          <div className="space-y-1">
            <p>YEP | Young Entrepreneurs Program</p>
            <p>@ Brown University</p>
          </div>

          <address className="space-y-3 not-italic md:text-right">
            <div className="space-y-1">
              <p>
                <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`} className="hover:text-yep-navy">
                  {CONTACT.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-2 hover:text-yep-navy">
                  {CONTACT.email}
                </a>
              </p>
            </div>
            <p>{CONTACT.address}</p>
          </address>
        </div>
      </footer>
    </>
  );
}
