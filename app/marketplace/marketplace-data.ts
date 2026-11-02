import { cosmic } from "@/lib/cosmic";
import type { MarketplaceBusiness, MarketplaceImage } from "./marketplace-types";

// Expected Cosmic response shape, these types describe the response we convert to our types below
type CosmicImage = {
  url?: string;
  imgix_url?: string;
};

type CosmicBusiness = {
  id: string;
  slug: string;
  title: string;
  // use actual key names on cosmic
  metadata: {
    business_description: string;
    founder_name: string;
    founder_story: string;
    founder_image?: CosmicImage | null;
    founder_image_alt?: string;
    product_name: string;
    product_description: string;
    product_image?: CosmicImage | null;
    product_image_alt?: string;
    purchase_url?: string | null;
  };
};

// small helper for image object type
function mapImage(
  image: CosmicImage | null | undefined,
  alt: string,
): MarketplaceImage | null {
  const url = image?.imgix_url || image?.url;
  return url ? { url, alt } : null;
}


// map received object fields to our object type
export async function getMarketplaceBusinesses(): Promise<MarketplaceBusiness[]> {
    // fetch objects from cosmic
  const { objects } = await cosmic.objects
    .find<CosmicBusiness>({ type: "marketplace-businesses" })
    .status("published")
    .props(["id", "slug", "title", "metadata"])
    .sort("-order")
    .limit(50);

  // map() creates one UI business object for every Cosmic object.
  return objects.map((object): MarketplaceBusiness => {
    const metadata = object.metadata;

    return {
      id: object.id,
      slug: object.slug,
      name: object.title,
      shortDescription: metadata.business_description,
      founderName: metadata.founder_name,
      founderStory: metadata.founder_story,
      founderImage: mapImage(
        metadata.founder_image,
        metadata.founder_image_alt || metadata.founder_name,
      ),
      productName: metadata.product_name,
      productDescription: metadata.product_description,
      productImage: mapImage(
        metadata.product_image,
        metadata.product_image_alt || metadata.product_name,
      ),
      purchaseUrl: metadata.purchase_url?.trim() || null,
    };
  });
}
