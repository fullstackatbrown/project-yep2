"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { MarketplaceBusiness } from "./marketplace-types";
import Image from "next/image";
import { accentButton } from "../layout/shared/buttons";
import styles from "./marketplace.module.css";

type Props = {
  businesses: MarketplaceBusiness[];
  children: ReactNode;
  // slug of the business to show first; falls back to the first business
  initialSlug?: string;
};

type RevealTextProps = {
  children: ReactNode;
  // milliseconds to stagger stacked lines
  delay?: number;
};

/**
 * Fades and slides its children up the first time they scroll into view.
 * Elements already on screen stay visible (no flash), and reduced-motion
 * users skip the effect entirely.
 */
function RevealText({ children, delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only hide what starts below the fold, so nothing in view flashes.
    if (element.getBoundingClientRect().top > window.innerHeight * 0.9) {
      setShown(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${shown ? styles.revealShown : styles.revealHidden}`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/**
 * Selected-business showcase. A full-bleed panel shows the current business, and the
 * tab strip along its top edge swaps which one is selected — there is no carousel.
 * Everything below (founder story, product, purchase link) follows the selection.
 * Receives all businesses from the cosmic marketplace-data.ts connection.
 */
export default function MarketplaceContent({ businesses, initialSlug, children }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(() =>
    Math.max(0, businesses.findIndex((business) => business.slug === initialSlug))
  );
  const count = businesses.length;

  const [windowStart, setWindowStart] = useState(() =>
    Math.min(Math.max(0, businesses.length - 4),
      Math.max(0, businesses.findIndex((business) => business.slug === initialSlug)))
  );
  const mobileRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  // Keep keyboard users in the selector when its responsive presentation changes.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const rememberFocus = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement) lastFocused.current = event.target;
    };
    const transferFocus = () => {
      const hidden = media.matches ? mobileRef.current : desktopRef.current;
      const visible = media.matches ? desktopRef.current : mobileRef.current;
      if (lastFocused.current && hidden?.contains(lastFocused.current)) {
        const target = visible?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]:not([inert])')
          ?? visible?.querySelector<HTMLButtonElement>('button:not([disabled]):not([inert])');
        target?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("focusin", rememberFocus);
    media.addEventListener("change", transferFocus);
    return () => {
      document.removeEventListener("focusin", rememberFocus);
      media.removeEventListener("change", transferFocus);
    };
  }, []);

  function selectBusiness(index: number) {
    setSelectedIndex(index);
    // A selection made on mobile must also be visible upon returning to desktop.
    setWindowStart((start) => index < start ? index : index >= start + 4 ? index - 3 : start);
  }

  if (count === 0) {
    return (
      <>
        {children}
        <p className="mx-auto max-w-7xl px-4 py-14 md:px-12">
          No businesses are available yet. Check back soon.
        </p>
      </>
    );
  }

  const selectedBusiness = businesses[selectedIndex];

  return (
    <div>
      <section
        aria-labelledby="marketplace-heading"
        className={`${styles.opening} bg-linear-to-b from-white via-yep-cream to-yep-yellow-300`}
      >
        {children}
        <div className={`${styles.showcase} mx-auto w-full max-w-7xl px-4 md:px-12`}>
          <div ref={mobileRef} className={styles.mobileSelector}>
            <p className={styles.selectorLabel}>Choose a business</p>
            {/* Future: consider a row cap and range navigation if the mobile grid grows too tall. */}
            <div className={styles.businessGrid} data-columns={count >= 6 ? 3 : 2} role="group" aria-label="Choose a business">
              {businesses.map((business, index) => (
                <button key={business.id} type="button" aria-pressed={index === selectedIndex}
                  onClick={() => selectBusiness(index)} className={styles.tile}>
                  <span className={styles.tileImage}>
                    {business.productImage ? (
                      <Image src={business.productImage.url} alt="" fill sizes="(min-width: 560px) 33vw, 50vw" className="object-cover" />
                    ) : <span className="m-auto text-xs text-neutral-600">Image coming soon</span>}
                    <span className={styles.founderBadge}>{business.founderName}</span>
                  </span>
                  <span className={styles.tileCopy}>
                    <span className="font-bold">{business.name}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div ref={desktopRef} className={styles.desktopSelector}>
            <div className={styles.selectorToolbar}>
              <p className={styles.selectorLabel}>Choose a business</p>
              {count > 4 && (
                <div className={styles.navigation}>
                  <span className="text-sm" aria-live="polite" aria-atomic="true">Businesses {windowStart + 1}–{Math.min(windowStart + 4, count)} of {count}</span>
                  <button type="button" className={styles.arrow} aria-label="Show previous business" aria-controls="marketplace-business-strip"
                    disabled={windowStart === 0} onClick={() => setWindowStart((start) => Math.max(0, start - 1))}>←</button>
                  <button type="button" className={styles.arrow} aria-label="Show next business" aria-controls="marketplace-business-strip"
                    disabled={windowStart >= count - 4} onClick={() => setWindowStart((start) => Math.min(count - 4, start + 1))}>→</button>
                </div>
              )}
            </div>
            <div className={styles.selectorViewport}>
              <div id="marketplace-business-strip" className={styles.selectorTrack} role="group" aria-label="Choose a business"
                style={{ "--visible-count": Math.min(4, count), "--window-start": windowStart } as CSSProperties}>
                {businesses.map((business, index) => (
                  <button key={business.id} type="button" className={styles.businessButton}
                    inert={index < windowStart || index >= windowStart + 4}
                    aria-pressed={index === selectedIndex} onClick={() => selectBusiness(index)}>
                    <span>{business.name}</span>
                    <span aria-hidden="true">{index === selectedIndex ? "✓" : "↗"}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.hero}>
            <div className="min-w-0 max-w-2xl">
              <h2 id="marketplace-selected" aria-live="polite"
                className="text-balance wrap-anywhere text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-yep-navy">
                {selectedBusiness.name}
              </h2>
              <p className="mt-3 text-pretty wrap-anywhere text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-yep-ink/80">
                {selectedBusiness.shortDescription}
              </p>
            </div>
            <div className={`${styles.heroImage} relative overflow-hidden rounded-2xl bg-white/60 shadow-md ring-1 ring-yep-navy/10`}>
              {selectedBusiness.heroImage ? (
                <Image key={selectedBusiness.id} src={selectedBusiness.heroImage.url} alt={selectedBusiness.heroImage.alt}
                  fill loading="eager" sizes="(min-width: 1280px) 568px, 50vw" className={`object-cover ${styles.backdrop}`} />
              ) : <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">Image coming soon</span>}
            </div>
          </div>
        </div>
        <div className={styles.scrollCue}>
          <a href="#marketplace-founder" onClick={(event) => {
            const founder = document.getElementById("marketplace-founder");
            if (!founder) return;
            event.preventDefault();
            founder.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
            founder.focus({ preventScroll: true });
            window.history.replaceState(null, "", "#marketplace-founder");
          }}>
            Explore the story &amp; product
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m2 3 6 6 6-6" /></svg>
          </a>
        </div>
      </section>

      {/* Re-keyed on selection so the whole details block animates in and visibly changes together */}
      <div key={selectedIndex} className={styles.detail}>
        <section
          id="marketplace-founder"
          tabIndex={-1}
          aria-labelledby="marketplace-founder-heading"
          className="scroll-mt-20 bg-white md:scroll-mt-28"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:gap-16 md:px-12 md:py-16">
            <div>
              <RevealText>
                <p className="text-xs font-medium uppercase tracking-widest text-yep-navy">
                  Founder story
                </p>
              </RevealText>
              <RevealText delay={80}>
                <h2
                  id="marketplace-founder-heading"
                  className="mt-2 text-balance text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight"
                >
                  {selectedBusiness.founderName}
                </h2>
              </RevealText>
              <RevealText delay={160}>
                <p className="mt-5 max-w-prose text-pretty text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-yep-ink">
                  {selectedBusiness.founderStory}
                </p>
              </RevealText>
            </div>
            <div className="relative overflow-hidden mx-auto flex aspect-square w-full max-w-xs items-center justify-center rounded-full bg-neutral-100 text-sm text-neutral-500 shadow-md ring-1 ring-neutral-200 md:max-w-[22rem]">
              {selectedBusiness.founderImage ? (
                <Image
                  src={selectedBusiness.founderImage.url}
                  alt={selectedBusiness.founderImage.alt}
                  fill
                  sizes="(min-width: 768px) 352px, 90vw"
                  className={`object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 ${styles.backdrop}`}
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
                  Founder image coming soon
                </span>
              )}
            </div>
          </div>
        </section>

        <section
          id="marketplace-product"
          aria-labelledby="marketplace-product-heading"
          className="scroll-mt-24 bg-linear-to-br from-white to-yep-yellow md:bg-linear-to-r"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-12 md:grid-cols-2 md:gap-16 md:py-16">
            <div className="md:order-2">
              <RevealText>
                <p className="text-xs font-medium uppercase tracking-widest text-yep-navy">
                  Product
                </p>
              </RevealText>
              <RevealText delay={80}>
                <h2
                  id="marketplace-product-heading"
                  className="mt-2 min-w-0 text-balance wrap-anywhere text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight"
                >
                  {selectedBusiness.productName}
                </h2>
              </RevealText>
              <RevealText delay={160}>
                <p className="mt-5 min-w-0 max-w-prose text-pretty text-[clamp(1rem,1.4vw,1.15rem)] whitespace-pre-line wrap-anywhere leading-relaxed">
                  {selectedBusiness.productDescription}
                </p>
              </RevealText>
              {/* Purchase CTA lives with the description so it stays beside the product copy */}
              <RevealText delay={240}>
                <div className="mt-8">
                  {selectedBusiness.purchaseUrl ? (
                    <a
                      href={selectedBusiness.purchaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={accentButton}
                    >
                      Purchase Now
                    </a>
                  ) : (
                    <p className="text-sm text-neutral-600">Purchase link coming soon.</p>
                  )}
                </div>
              </RevealText>
            </div>
            <div className="relative overflow-hidden mx-auto flex aspect-[4/3] w-full max-w-xs items-center justify-center rounded-2xl bg-neutral-200 text-sm text-neutral-500 shadow-md md:order-1 md:mx-0 md:max-w-[32rem]">
              {selectedBusiness.productImage ? (
                <Image
                  src={selectedBusiness.productImage.url}
                  alt={selectedBusiness.productImage.alt}
                  fill
                  sizes="(min-width: 1174px) 512px, (min-width: 768px) calc(47.75vw - 3rem), (min-width: 352px) 320px, calc(100vw - 2rem)"
                  className={`object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 ${styles.backdrop}`}
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
                  Product image coming soon
                </span>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
