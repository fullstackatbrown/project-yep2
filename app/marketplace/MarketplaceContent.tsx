"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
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

  // Scroll cue visibility: shown while the founder section is still below the fold,
  // hidden once the user has scrolled it up near the top (or after clicking the cue).
  const [showCue, setShowCue] = useState(true);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // Looked up on each pass because the details block is re-keyed on selection.
      const founder = document.getElementById("marketplace-founder");
      setShowCue(founder ? founder.getBoundingClientRect().top > 160 : true);
    };
    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);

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
        className="bg-linear-to-b from-white via-yep-cream to-yep-yellow-300"
      >
        {children}

        {/* Selected-business showcase: the panel shares the page's single background wash */}
        <div className="relative isolate overflow-hidden text-yep-ink">
          <div className="mx-auto flex max-w-7xl flex-col px-4 md:px-12">
            {/* Clickable tab strip along the panel's top edge */}
            <div
              role="group"
              aria-label="Choose a business"
              className="flex gap-2 overflow-x-auto pt-7 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {businesses.map((business, index) => {
                const selected = index === selectedIndex;
                return (
                  <button
                    key={business.id}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-current={selected ? "true" : undefined}
                    className={`group flex min-w-[8.5rem] flex-1 cursor-pointer flex-col items-start rounded-b-lg border-t-2 px-2 pb-3 pt-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yep-navy active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 ${
                      selected
                        ? "border-yep-navy bg-linear-to-t from-neutral-900/12 via-neutral-900/6 to-neutral-900/0"
                        : "border-yep-navy/20 hover:border-yep-navy/40 hover:bg-neutral-900/[0.03]"
                    }`}
                  >
                    <span
                      className={`whitespace-nowrap text-sm ${
                        selected
                          ? "font-bold text-yep-navy"
                          : "font-semibold text-yep-navy/60 group-hover:text-yep-navy"
                      }`}
                    >
                      {business.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid items-center gap-8 pb-10 pt-7 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pb-12 md:pt-9">
              <div className="max-w-2xl">
                <h2
                  id="marketplace-selected"
                  aria-live="polite"
                  className="text-balance text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-yep-navy"
                >
                  {selectedBusiness.name}
                </h2>
                <p className="mt-3 max-w-2xl text-pretty text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-yep-ink/80">
                  {selectedBusiness.shortDescription}
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/60 shadow-md ring-1 ring-yep-navy/10">
                {selectedBusiness.heroImage ? (
                  <Image
                    key={selectedBusiness.id}
                    src={selectedBusiness.heroImage.url}
                    alt={selectedBusiness.heroImage.alt}
                    fill
                    loading="eager"
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className={`object-cover ${styles.backdrop}`}
                  />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
                    Image coming soon
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Floating scroll cue: fixed to the bottom of the viewport, fading out once the founder story is in view */}
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center">
          <a
            href="#marketplace-founder"
            aria-label="Go to the founder story"
            aria-hidden={!showCue}
            tabIndex={showCue ? 0 : -1}
            onClick={(event) => {
              const founder = document.getElementById("marketplace-founder");
              if (!founder) return;
              event.preventDefault();
              const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              founder.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start",
              });
              window.history.replaceState(null, "", "#marketplace-founder");
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-yep-navy/75 text-white shadow-md backdrop-blur-sm transition-opacity duration-300 hover:bg-yep-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy motion-reduce:transition-none ${
              showCue ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            } animate-bounce motion-reduce:animate-none`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M2 4l4 4 4-4" />
            </svg>
          </a>
        </div>
      </section>

      {/* Re-keyed on selection so the whole details block animates in and visibly changes together */}
      <div key={selectedIndex} className={styles.detail}>
        <section
          id="marketplace-founder"
          aria-labelledby="marketplace-founder-heading"
          className="scroll-mt-24 bg-white"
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
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-12 sm:grid-cols-2 sm:gap-x-[clamp(1.5rem,4.5vw,4rem)] sm:py-16">
            <div className="sm:order-2">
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
            <div className="relative overflow-hidden mx-auto flex aspect-[4/3] w-full max-w-xs items-center justify-center rounded-2xl bg-neutral-200 text-sm text-neutral-500 shadow-md sm:order-1 sm:mx-0 sm:max-w-[32rem]">
              {selectedBusiness.productImage ? (
                <Image
                  src={selectedBusiness.productImage.url}
                  alt={selectedBusiness.productImage.alt}
                  fill
                  sizes="(min-width: 1174px) 512px, (min-width: 768px) calc(47.75vw - 3rem), (min-width: 640px) calc(47.75vw - 1rem), (min-width: 352px) 320px, calc(100vw - 2rem)"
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
