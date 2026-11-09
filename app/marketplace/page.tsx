import type { Metadata } from "next";
import MarketplaceContent from "./MarketplaceContent";
import { getMarketplaceBusinesses } from "./marketplace-data";
import styles from "./marketplace.module.css";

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
      <MarketplaceContent businesses={businesses} initialSlug={initialSlug}>
        <div className="mx-auto max-w-7xl px-4 pb-5 pt-9 text-center md:px-12 md:pt-12">
          <h1
            id="marketplace-heading"
            className={`${styles.intro} text-balance text-[clamp(1.875rem,4.5vw,3rem)] font-bold leading-tight tracking-tight`}
          >
            Student Business Marketplace
          </h1>
          <p className={`${styles.intro} ${styles.introDelay} mt-3 text-pretty text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed`}>
            Meet the student founders behind YEP&apos;s businesses. Pick one
            below to read its story and shop its product.
          </p>
        </div>
      </MarketplaceContent>
    </div>
  );
}
