import MarketplaceContent from "../MarketplaceContent";
import { getMarketplaceBusinesses } from "../marketplace-data";
import { notFound } from "next/navigation";
export default async function Review() {
 if (process.env.NODE_ENV !== "development") notFound();
 const source = await getMarketplaceBusinesses();
 if (!source.length) notFound();
 const businesses = Array.from({length: 9}, (_, i) => ({...source[i % source.length], id: `preview-${i}`, slug: `preview-${i}`, name: i < source.length ? source[i].name : `Sample business ${i + 1}`}));
 return <MarketplaceContent businesses={businesses}><div className="mx-auto max-w-7xl px-4 pb-5 pt-6 text-center md:px-12 md:pt-8"><h1 id="marketplace-heading" className="text-[clamp(1.875rem,4.5vw,3rem)] font-bold leading-tight">Student Business Marketplace</h1><p className="mt-3 text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed">Local preview: nine businesses using repeated sample content. Cosmic is unchanged.</p></div></MarketplaceContent>;
}
