"use client";
import {useState} from 'react';
import type { MarketplaceBusiness } from "./marketplace-types";
import Image from "next/image";

type Props = {
  businesses: MarketplaceBusiness[];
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
    <div
      className={`flex aspect-square min-h-72 w-full min-w-0 flex-col items-center rounded-2xl border-2 px-3 py-6 sm:px-6 md:px-8 md:py-8 ${cardStyle}`}
    >
      <h3
        className={`max-w-[12ch] text-xl font-bold leading-tight sm:text-2xl md:text-3xl ${titleStyle}`}
      >
        {business.name}
      </h3>
      <p className="mt-6 max-w-[24ch] leading-snug md:mt-10">
        {business.shortDescription}
      </p>
    </div>
  );
}

/**
 * Everything that dynamically updates when the carousel buttons are interacted with; i.e. product name and description, founder section, product section, and purchase link. Uses cosmic to be able to change dynamic values including images, text and links. Receives all businesses from the cosmic marketplace-data.ts connection
 * @param param0 all the businesses
 * @returns 
 */
export default function MarketplaceContent({ businesses, initialSlug }: Props) {
  // Start on the business matching initialSlug. findIndex returns -1 when there's no match
  // (or no slug), and Math.max turns that into 0, the first business.
  const [selectedIndex, setSelectedIndex] = useState(() =>
    Math.max(0, businesses.findIndex((business) => business.slug === initialSlug)),
  );
  const count = businesses.length;

  if (count === 0) {
    return <p>No businesses are available yet. Check back soon.</p>;
  }

  // we need three businesses to show
  const selectedBusiness = businesses[selectedIndex];
  const previousIndex = (selectedIndex - 1 + count) % count;
  const nextIndex = (selectedIndex + 1) % count;

  // when the left or right button is clicked
  function move(direction: -1 | 1) {
    setSelectedIndex((current) => (
      (current + direction + count) % count
    ));
  }  

  return (
    <div>
      <section
        aria-labelledby="marketplace-carousel"
        className="text-center"
      >
        <h2 id="marketplace-carousel" className="sr-only">
          Explore student businesses
        </h2>

        <div className="relative mx-auto mb-10 max-w-7xl px-6 md:mb-12 md:px-12">

          <button
            type="button"
            aria-label="Previous business"
            onClick={() => move(-1)}
            className="group absolute left-1 top-1/2 z-10 flex h-16 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy md:left-6"
          >
            <span className="flex h-16 w-6 items-center justify-center rounded-lg bg-yep-navy transition-colors group-hover:bg-yep-navy-700 motion-reduce:transition-none">
              <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor" aria-hidden="true">
                <path d="M9 2 2 10 9 18Z" />
              </svg>
            </span>
          </button>

          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] items-start gap-3 md:gap-8">
            <div className="mt-3 min-w-0 overflow-hidden md:mt-4">
              <div className="w-[200%] -translate-x-1/2">
                <BusinessCard business={businesses[previousIndex]} selected={false} />
              </div>
            </div>
            <BusinessCard business={selectedBusiness} selected={true} />
            <div className="mt-3 min-w-0 overflow-hidden md:mt-4">
              <div className="w-[200%]">
                <BusinessCard business={businesses[nextIndex]} selected={false} />
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next business"
            onClick={() => move(1)}
            className="group absolute right-1 top-1/2 z-10 flex h-16 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy md:right-6"
          >
            <span className="flex h-16 w-6 items-center justify-center rounded-lg bg-yep-navy transition-colors group-hover:bg-yep-navy-700 motion-reduce:transition-none">
              <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor" aria-hidden="true">
                <path d="M3 2 10 10 3 18Z" />
              </svg>
            </span>
          </button>
        </div>

        <div className="bg-linear-to-b from-white to-neutral-300 px-4 py-8 text-center md:py-10">
          <p className="text-sm font-semibold text-neutral-600">{selectedIndex + 1} / {count}</p>
        </div>
      </section>
    
      <section aria-labelledby="marketplace-founder" className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16 md:px-12 md:py-20">
          <div>
            <h2
              id="marketplace-founder"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              {selectedBusiness.founderName} Story
            </h2>
            <p className="mt-6 max-w-prose leading-relaxed text-yep-ink">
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
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16 md:px-12 md:py-20">
          <div className="relative overflow-hidden mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-2xl bg-neutral-200 text-sm text-neutral-500">
            {selectedBusiness.productImage? (
                <Image
                  src={selectedBusiness.productImage.url}
                  alt={selectedBusiness.productImage.alt}
                  fill
                  sizes="(min-width: 768px) 384px, 90vw"
                  className="object-cover"
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
                  Product image coming soon
                </span>
              )}
          </div>
          <div>
            <h2
              id="marketplace-product"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              {selectedBusiness.productName}
            </h2>
            <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed">
              {selectedBusiness.productDescription}
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="marketplace-purchase"
        className="mt-8 bg-yep-navy text-white md:mt-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-[2fr_1fr] md:gap-16 md:px-30 md:py-12">
          <div>
            <h2
              id="marketplace-purchase"
              className="text-4xl font-bold tracking-tight md:text-5xl"
            >
              Want to purchase?
            </h2>
            {selectedBusiness.purchaseUrl ? (
              <a
                href={selectedBusiness.purchaseUrl}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-2xl bg-yep-yellow px-8 py-3 text-2xl font-bold text-yep-navy underline underline-offset-4 transition-colors hover:bg-yep-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none md:text-3xl"
              >
                Click here.
              </a>
            ) : (
              <p className="mt-6">Purchase link coming soon.</p>
            )}
          </div>
          <div className="flex aspect-[4/3] w-60 max-w-60 items-center justify-center rounded-2xl bg-neutral-100 text-sm text-neutral-500 md:40">
            Product image
          </div>
        </div>
      </section>
    </div>
  );
}
