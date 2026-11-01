"use client";
import {useState} from 'react';
import type { MarketplaceBusiness } from "./marketplace-types";

type Props = {
  businesses: MarketplaceBusiness[];
};

export default function MarketplaceContent({ businesses }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const count = businesses.length;

  if (count === 0) {
    return <p>No businesses are available yet. Check back soon.</p>;
  }

  const selectedBusiness = businesses[selectedIndex];

  // when the left or right button is clicked
  function move(direction: -1 | 1) {
    setSelectedIndex((current) => (
      (current + direction + count) % count
    ));
  }  

  return (
    <div>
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
          <div className="flex aspect-square min-h-72 w-[200%] -translate-x-1/2 flex-col items-center rounded-2xl bg-yep-yellow-100/60 px-3 py-6 sm:px-6 md:py-8">
            <h3 className="max-w-[12ch] text-xl font-bold leading-tight sm:text-2xl md:text-3xl">Student Business A</h3>
            <p className="mt-6 max-w-[24ch] leading-snug md:mt-10">Business description</p>
          </div>
        </div>
        <div className="flex aspect-square min-h-72 w-full min-w-0 flex-col items-center rounded-2xl border-2 border-yep-yellow-300 bg-yep-yellow-100 px-3 py-6 sm:px-6 md:px-8 md:py-8">
          <h3 className="max-w-[12ch] text-xl font-bold leading-tight underline decoration-2 underline-offset-4 sm:text-2xl md:text-3xl">
            {selectedBusiness.name}
          </h3>
          <p className="mt-6 max-w-[24ch] leading-snug md:mt-10">
            {selectedBusiness.shortDescription}
          </p>
        </div>
        <div className="mt-3 min-w-0 overflow-hidden md:mt-4">
          <div className="flex aspect-square min-h-72 w-[200%] flex-col items-center rounded-2xl bg-yep-yellow-100/60 px-3 py-6 sm:px-6 md:py-8">
            <h3 className="max-w-[12ch] text-xl font-bold leading-tight sm:text-2xl md:text-3xl">Student Business B</h3>
            <p className="mt-6 max-w-[24ch] leading-snug md:mt-10">Business description</p>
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
      <div className="bg-linear-to-b from-white to-neutral-300 px-4 py-8 text-center md:py-10">
          <p className="text-sm font-semibold text-neutral-600">{selectedIndex + 1} / {count}</p>
        </div>
    </div>
  );
}
