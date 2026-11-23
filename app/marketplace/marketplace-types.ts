export type MarketplaceImage = {
  url: string;
  alt: string;
};

export type MarketplaceBusiness = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  founderName: string;
  founderStory: string;
  founderImage: MarketplaceImage | null;
  productName: string;
  productDescription: string;
  productImage: MarketplaceImage | null;
  // Wide image for the showcase panel; falls back to productImage when unset.
  heroImage: MarketplaceImage | null;
  purchaseUrl: string | null;
};