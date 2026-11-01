import type { Metadata } from "next";
import MarketplaceContent from "./MarketplaceContent";
import type { MarketplaceBusiness } from "./marketplace-types";

export const metadata: Metadata = { title: "Student Business Marketplace | YEP!" };

// businesses
const demoBusinesses: MarketplaceBusiness[] = [
  {
    id: "1",
    slug: "slug",
    name: "business-name",
    shortDescription: "description",
    founderName: "founder-name", // is this one necessary
    founderStory: "founder-story",
    founderImage: null,
    productName: "product-name",
    productDescription: "product-description",
    productImage: null,
    purchaseUrl: "youtube.com"
  },
  {
    id: "2",
    slug: "slug",
    name: "business-name",
    shortDescription: "description",
    founderName: "founder-name", // is this one necessary
    founderStory: "founder-story",
    founderImage: null,
    productName: "product-name",
    productDescription: "product-description",
    productImage: null,
    purchaseUrl: "youtube.com"
  },
  {
    id: "3",
    slug: "slug",
    name: "business-name",
    shortDescription: "description",
    founderName: "founder-name", // is this one necessary
    founderStory: "founder-story",
    founderImage: null,
    productName: "product-name",
    productDescription: "product-description",
    productImage: null,
    purchaseUrl: "youtube.com"
  }
];

export default function Page() {
  return (
    <div className="bg-white text-yep-ink">
      <section
        aria-labelledby="marketplace-heading"
        className="mx-auto max-w-7xl px-4 pb-8 pt-12 text-center md:px-12 md:pb-12 md:pt-16"
      >
        <h1
          id="marketplace-heading"
          className="text-3xl font-bold tracking-tight md:text-5xl"
        >
          Student Business Marketplace
        </h1>
        <p className="mx-auto mt-4 max-w-prose leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur.
        </p>
      </section>
      <section
        aria-labelledby="marketplace-carousel"
        className="text-center"
      >
        <h2 id="marketplace-carousel" className="sr-only">
          Explore student businesses
        </h2>
        <div className="relative mx-auto mb-10 max-w-7xl px-6 md:mb-12 md:px-12">
          <MarketplaceContent businesses={demoBusinesses} />
        </div>
      </section>

      <section aria-labelledby="marketplace-founder" className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16 md:px-12 md:py-20">
          <div>
            <h2
              id="marketplace-founder"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              Founder Story
            </h2>
            <p className="mt-6 max-w-prose leading-relaxed text-yep-ink">
              Founder description.
            </p>
          </div>
          <div className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center rounded-full bg-neutral-100 text-sm text-neutral-500 md:max-w-sm">
            Founder image
          </div>
        </div>
      </section>

      {/* The section paints the full-width background; the inner div limits content width. */}
      <section
        aria-labelledby="marketplace-product"
        className="bg-linear-to-br from-white to-yep-yellow md:bg-linear-to-r"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16 md:px-12 md:py-20">
          <div className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-2xl bg-neutral-200 text-sm text-neutral-500">
            Product image
          </div>
          <div>
            <h2
              id="marketplace-product"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              Product Name
            </h2>
            <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed">
              Description
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="marketplace-purchase"
        className="mt-8 bg-yep-navy text-white md:mt-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-[2fr_1fr] md:gap-16 md:px-12 md:py-12">
          <div>
            <h2
              id="marketplace-purchase"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              Want to purchase?
            </h2>
            <a
              href="https://youtube.com"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-2xl bg-yep-yellow px-8 py-3 text-xl font-bold text-yep-navy underline underline-offset-4 transition-colors hover:bg-yep-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none md:text-2xl"
            >
              Link to item
            </a>
          </div>
          <div className="flex aspect-[4/3] w-full max-w-60 items-center justify-center rounded-2xl bg-neutral-100 text-sm text-neutral-500 md:justify-self-end">
            Product image
          </div>
        </div>
      </section>
    </div>
  );
}
