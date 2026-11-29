import { cosmic } from "@/lib/cosmic";
import { mapHomePage, type CosmicHomePage } from "./home-mapping";
import type { HomePageContent } from "./home-types";

// Fetches the home page's content from Cosmic (same approach as app/about/about-data.ts).
// Object type and fields: see app/home/README.md.

// Cosmic answers "no objects found" with a 404 error rather than an empty result.
function isNotFound(error: unknown): boolean {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

/**
 * Everything on the home page. Any blank field keeps its placeholder, and if there's no
 * published home-page object or Cosmic can't be reached, the whole page shows placeholders.
 */
export async function getHomePage(): Promise<HomePageContent> {
  try {
    // findOne's type parameters are <query type, result type>, so the result type goes second
    const { object } = await cosmic.objects
      .findOne<{ type: string }, CosmicHomePage>({ type: "home-page" })
      .status("published")
      .props(["metadata"]);

    return mapHomePage(object);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load the home page from Cosmic:", error);
    return mapHomePage(null);
  }
}
