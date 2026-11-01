import type { Metadata } from "next";
import MarketplaceContent from "./MarketplaceContent";
import type { MarketplaceBusiness } from "./marketplace-types";
import type { MarketplaceImage } from "./marketplace-types";

export const metadata: Metadata = { title: "Student Business Marketplace | YEP!" };

// founder images
const demoFounderImages: MarketplaceImage[] = [
  {
    url: "https://youtube.com",
    alt: "founder-image-1"
  },
  {
    url: "https://youtube.com",
    alt: "founder-image-2"
  },
  {
    url: "https://youtube.com",
    alt: "founder-image-3"
  },
]

// product images
const demoProductImages: MarketplaceImage[] = [
  {
    url: "https://youtube.com",
    alt: "product-image-1"
  },
  {
    url: "https://youtube.com",
    alt: "product-image-2"
  },
  {
    url: "https://youtube.com",
    alt: "product-image-3"
  },
]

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
    purchaseUrl: "https://youtube.com"
  },
  {
    id: "2",
    slug: "slug",
    name: "business-name",
    shortDescription: "description",
    founderName: "founder-name",
    founderStory: "founder-story",
    founderImage: null,
    productName: "product-name",
    productDescription: "product-description",
    productImage: null,
    purchaseUrl: "https://youtube.com"
  },
  {
    id: "3",
    slug: "slug",
    name: "business-name",
    shortDescription: "description",
    founderName: "founder-name", 
    founderStory: "founder-story",
    founderImage: null,
    productName: "product-name",
    productDescription: "product-description",
    productImage: null,
    purchaseUrl: "https://youtube.com"
  }
];

/**
 * Page title + description, plus our marketplace content component.
 */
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
      <MarketplaceContent businesses={demoBusinesses} />
    </div>
  );
}
