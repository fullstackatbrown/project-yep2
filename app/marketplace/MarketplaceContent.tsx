"use client";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import type { MarketplaceBusiness } from "./marketplace-types";
import Image from "next/image";
import DragTrack from "./DragTrack";
import { accentButton } from "../layout/shared/buttons";
import styles from "./carousel.module.css";

type Props = {
  businesses: MarketplaceBusiness[];
  children: ReactNode;
  // slug of the business to show first; falls back to the first business
  initialSlug?: string;
};

type BusinessCardProps = {
  business: MarketplaceBusiness;
  selected: boolean;
};

/**
 * Each business card is governed by the html and css of this object. cardStyle and titleStyle may be updated as fitting. Since at selected card has special properties, we need to pass that in as a prop.
 * @param param0 whether or not it is selected, and the business information tied to the marketplace-business object
 * @returns 
 */
function BusinessCard({ business, selected }: BusinessCardProps) {
  const cardStyle = selected
    ? "border-yep-yellow-300 bg-yep-yellow-100"
    : "border-transparent bg-yep-yellow-100/60";

  const titleStyle = selected
    ? "underline decoration-2 underline-offset-4"
    : "";

  return (
    <div className={`${styles.card} @container w-full min-w-0`}>
      <div
        className={`flex min-h-[min(var(--card-width),clamp(18rem,100dvh_-_22rem,38rem))] w-full flex-col items-center wrap-anywhere rounded-2xl border-2 px-[clamp(0.75rem,calc(32cqw_-_3rem),22cqw)] py-[clamp(1.5rem,3vw,2rem)] ${cardStyle}`}
      >
        <h3
          className={`w-full text-[clamp(1.25rem,3vw,2.125rem)] font-bold leading-tight ${titleStyle}`}
        >
          {business.name}
        </h3>
        <p className="mt-[clamp(1.5rem,3.5vw,2.5rem)] w-full text-[clamp(1.125rem,3vw,1.6rem)] leading-snug">
          {business.shortDescription}
        </p>
      </div>
    </div>
  );
}

/**
 * Everything that dynamically updates when the carousel buttons are interacted with; i.e. product name and description, founder section, product section, and purchase button. Uses cosmic to be able to change dynamic values including images, text and links. Receives all businesses from the cosmic marketplace-data.ts connection
 * @param param0 all the businesses
 * @returns 
 */
export default function MarketplaceContent({ businesses, initialSlug, children }: Props) {
  const [position, setPosition] = useState(() =>
    Math.max(0, businesses.findIndex((business) => business.slug === initialSlug))
  );
  const [direction, setDirection] = useState<-1 | 1>();
  const count = businesses.length;
  
  // set the view to include the entireity of the marketplace header section persisting through vertical window resize
  const gridRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const [openingHeight, setOpeningHeight] = useState(0);

  useEffect(() => {
    const opening = openingRef.current;
    if (!opening) return;
    const observer = new ResizeObserver(() => setOpeningHeight(opening.offsetHeight));
    observer.observe(opening);
    return () => observer.disconnect();
  }, [count]);

  if (count === 0) {
    return <>{children}<p>No businesses are available yet. Check back soon.</p></>;
  }

  function businessIndex(slot: number) {
    return ((slot % count) + count) % count;
  }
  const selectedIndex = businessIndex(position);
  const selectedBusiness = businesses[selectedIndex];
  // when the left or right button is clicked
  function move(step: -1 | 1) {
    if (count < 2) return;
    setDirection(step);
    setPosition((current) => current + step);
  }  

  function preserveSelectorFocus(event: FocusEvent<HTMLDivElement>) {
    // Browsers blur a focused button when its layout becomes display:none.
    if (event.relatedTarget || event.currentTarget.getClientRects().length > 0) return;
    const nextControl = event.currentTarget === gridRef.current
      ? carouselRef.current?.querySelector<HTMLButtonElement>("button")
      : gridRef.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    nextControl?.focus({ preventScroll: true });
  }

  return (
    <div>
      <section aria-labelledby="marketplace-heading">
        <div ref={openingRef} className="flow-root">
          {children}
          <div className="flow-root text-center">
            <h2 id="marketplace-carousel" className="sr-only">
              Explore student businesses
            </h2>

            <div ref={gridRef} onBlurCapture={preserveSelectorFocus} className={styles.businessGrid} role="group" aria-label="Choose a business">
              {businesses.map((business, index) => (
                <button
                  key={business.id}
                  type="button"
                  aria-pressed={index === selectedIndex}
                  onClick={() => setPosition(index)}
                  className={`${styles.tile} flex min-w-0 flex-col overflow-hidden rounded-xl border border-yep-navy bg-white text-left text-yep-navy focus-visible:outline-2 focus-visible:outline-offset-4`}
                >
                  <span className="relative isolate flex aspect-[3/2] w-full items-start bg-neutral-100 p-2">
                    {business.productImage && (
                      <Image
                        src={business.productImage.url}
                        alt=""
                        fill
                        sizes="(min-width: 560px) 220px, 46vw"
                        className="-z-10 object-cover"
                      />
                    )}
                    <span className="max-w-full rounded-lg bg-yep-yellow-300 px-2 py-1 text-xs font-semibold wrap-anywhere">
                      {business.founderName}
                    </span>
                  </span>
                  <span className="px-2.5 py-2 text-sm font-bold underline wrap-anywhere">
                    {business.name}
                  </span>
                </button>
              ))}
            </div>

            <div ref={carouselRef} onBlurCapture={preserveSelectorFocus} className={`${styles.desktopOnly} relative mx-auto mb-4 w-full max-w-7xl shrink-0 px-4 md:px-12 [--card-width:min(calc(66.667vw_-_3rem),calc(32vw_+_7rem),38rem)]`}>

              <button
                type="button"
                aria-label="Previous business"
                onClick={() => move(-1)}
                className="group absolute left-4 md:left-12 top-1/2 z-10 flex h-16 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy"
              >
                <span className="flex h-16 w-6 items-center justify-center rounded-lg bg-yep-navy transition-colors group-hover:bg-yep-navy-700 motion-reduce:transition-none">
                  <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor" aria-hidden="true">
                    <path d="M9 2 2 10 9 18Z" />
                  </svg>
                </span>
              </button>

              <div className={styles.cards} data-direction={direction}>
                <DragTrack
                  key={position}
                  enabled={count > 1}
                  onLand={(step) => {
                    setDirection(undefined);
                    setPosition((current) => current + step);
                  }}
                >
                  {(previewStep) => [-1, 0, 1].map((offset) => (
                    <div
                      key={previewStep + offset}
                      aria-hidden={offset !== 0}
                      className={`w-[var(--card-width)] shrink-0 ${offset === 0 ? "" : "pt-[clamp(0.75rem,1.5vw,1rem)]"}`}
                    >
                      <BusinessCard
                        business={businesses[businessIndex(position + previewStep + offset)]}
                        selected={offset === 0}
                      />
                    </div>
                  ))}
                </DragTrack>
              </div>

              <button
                type="button"
                aria-label="Next business"
                onClick={() => move(1)}
                className="group absolute right-4 md:right-12 top-1/2 z-10 flex h-16 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy"
              >
                <span className="flex h-16 w-6 items-center justify-center rounded-lg bg-yep-navy transition-colors group-hover:bg-yep-navy-700 motion-reduce:transition-none">
                  <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor" aria-hidden="true">
                    <path d="M3 2 10 10 3 18Z" />
                  </svg>
                </span>
              </button>
            </div>

          </div>
        </div>
        <div
          className="grid [--header-offset:4rem] md:[--header-offset:6.25rem] h-[clamp(3.25rem,calc(100dvh_-_var(--header-offset)_-_var(--opening-height)),8rem)] place-items-center bg-linear-to-b from-white to-neutral-300 px-4 py-4 text-center"
          // here is where we actually set the opening height of header
          style={{ "--opening-height": `${openingHeight}px` } as CSSProperties}
        >
          <svg className={styles.gridChevron} aria-hidden="true" width="22" height="14" viewBox="0 0 22 14" fill="none">
            <path d="m2 2 9 9 9-9" stroke="currentColor" strokeWidth="2.5" />
          </svg>
          <p className={`${styles.desktopOnly} text-sm font-semibold text-neutral-600`}>{selectedIndex + 1} / {count}</p>
        </div>
      </section>

      <section aria-labelledby="marketplace-founder" className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16 md:px-12 md:py-20">
          <div>
            <h2
              id="marketplace-founder"
              className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight"
            >
              {selectedBusiness.founderName} Story
            </h2>
            <p className="mt-6 max-w-prose text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed text-yep-ink">
              {selectedBusiness.founderStory}
            </p>
          </div>
          <div className="relative overflow-hidden mx-auto flex aspect-square w-full max-w-xs items-center justify-center rounded-full bg-neutral-100 text-sm text-neutral-500 md:max-w-sm">
             {selectedBusiness.founderImage ? (
                <Image
                  src={selectedBusiness.founderImage.url}
                  alt={selectedBusiness.founderImage.alt}
                  fill
                  sizes="(min-width: 768px) 384px, 90vw"
                  className="object-cover"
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
        aria-labelledby="marketplace-product"
        className="bg-linear-to-br from-white to-yep-yellow md:bg-linear-to-r"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-y-10 px-4 py-14 md:px-12 sm:py-[clamp(2rem,5.5vw,5rem)] sm:grid-cols-2 sm:gap-x-[clamp(1.5rem,4.5vw,4rem)]">
          <div className="min-w-0 sm:col-start-2 sm:row-start-1">
            <h2
              id="marketplace-product"
              className="min-w-0 wrap-anywhere text-[clamp(1.875rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight"
            >
              {selectedBusiness.productName}
            </h2>
            <div className="mt-6 max-w-prose">
              <p className="text-[clamp(1rem,1.5vw,1.25rem)] whitespace-pre-line wrap-anywhere leading-relaxed">
                {selectedBusiness.productDescription}
              </p>
              {/* Purchase CTA lives with the description so it stays beside the product copy */}
              <div className="mt-6">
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
            </div>
          </div>
          <div className="relative overflow-hidden mx-auto flex aspect-square w-full max-w-xs sm:mx-0 sm:row-start-1 sm:col-start-1 sm:max-w-[32rem] items-center justify-center rounded-2xl bg-neutral-200 text-sm text-neutral-500">
            {selectedBusiness.productImage? (
                <Image
                  src={selectedBusiness.productImage.url}
                  alt={selectedBusiness.productImage.alt}
                  fill
                  sizes="(min-width: 1174px) 512px, (min-width: 768px) calc(47.75vw - 3rem), (min-width: 640px) calc(47.75vw - 1rem), (min-width: 352px) 320px, calc(100vw - 2rem)"
                  className="object-cover"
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
  );
}
