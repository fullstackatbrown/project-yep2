import type { Metadata } from "next";
import MarketplaceContent from "./MarketplaceContent";
import { getMarketplaceBusinesses } from "./marketplace-data";

export const metadata: Metadata = { title: "Student Business Marketplace | YEP!" };

/**
 * Page title + description, plus our marketplace content component.
 */
export default async function Page({ searchParams }: PageProps<"/marketplace">) {
  // get all business data from from cosmic, instead of writing them out in code 
  const businesses = await getMarketplaceBusinesses();
  // A link like /marketplace?business=<slug> (e.g. from the media gallery) opens the carousel
  // on that business. Reading the URL means this page is rendered per request, not at build time.
  const { business } = await searchParams;
  // `business` is an array if the URL repeats it (?business=a&business=b); ignore that case.
  const initialSlug = typeof business === "string" ? business : undefined;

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
      <MarketplaceContent
        businesses={businesses}
        initialSlug={initialSlug}
      />
    </div>
  );
}
