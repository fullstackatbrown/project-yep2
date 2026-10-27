"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import Logo from "../shared/Logo";
import { JOIN_CTA, PRIMARY_NAV, type NavLink } from "../shared/nav-links";

/** True when `pathname` is `href` or a sub-route of it (e.g. /marketplace/some-business). */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  // Subtle shadow once the page scrolls under the sticky header.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: Escape closes it, and the page behind doesn't scroll.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  // Close the mobile menu if the window is resized up to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 bg-linear-to-b from-yep-yellow-300 to-white transition-shadow ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-yep-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:h-25 md:px-12">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-10">
            {PRIMARY_NAV.map((link) => (
              <li key={link.href}>
                <DesktopLink link={link} active={isActive(pathname, link.href)} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={JOIN_CTA.href}
            className="hidden whitespace-nowrap rounded-lg bg-yep-navy px-5 py-2 text-sm font-medium uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-yep-navy-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy sm:inline-block"
          >
            {JOIN_CTA.label}
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg text-yep-navy hover:bg-yep-yellow-100 focus-visible:outline-2 focus-visible:outline-yep-navy md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id={menuId}
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-yep-yellow-300 bg-yep-cream md:hidden"
      >
        <nav aria-label="Main mobile" className="px-4 py-6">
          <ul className="flex flex-col gap-1">
            {PRIMARY_NAV.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-lg font-medium transition ${
                      active
                        ? "bg-yep-yellow-300 text-yep-navy"
                        : "text-yep-ink hover:bg-yep-yellow-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={JOIN_CTA.href}
            onClick={closeMenu}
            className="mt-6 block rounded-lg bg-yep-navy px-6 py-3 text-center font-medium uppercase tracking-wide text-white hover:bg-yep-navy-700"
          >
            {JOIN_CTA.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function DesktopLink({ link, active }: { link: NavLink; active: boolean }) {
  return (
    <Link
      href={link.href}
      aria-current={active ? "page" : undefined}
      className={`group relative whitespace-nowrap py-1 text-sm transition-colors lg:text-base hover:text-yep-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yep-navy ${
        active ? "font-semibold text-yep-navy" : "text-yep-ink"
      }`}
    >
      {link.label}
      {/* Underline grows on hover, stays full on the current page */}
      <span
        aria-hidden="true"
        className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-yep-navy transition-all duration-200 ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </Link>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
