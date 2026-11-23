import { cosmic } from "@/lib/cosmic";
import { mapAboutPage, type CosmicAboutPage } from "./about-mapping";
import type { AboutPageContent } from "./about-types";

// Fetches the About page's content from Cosmic (same approach as app/team/team-data.ts).
// Object type and fields: see app/about/README.md.

// Cosmic answers "no objects found" with a 404 error rather than an empty result.
function isNotFound(error: unknown): boolean {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

/**
 * Everything on the About page. Any blank field keeps its placeholder, and if there's no
 * published about-page object or Cosmic can't be reached, the whole page shows placeholders.
 */
export async function getAboutPage(): Promise<AboutPageContent> {
  try {
    // findOne's type parameters are <query type, result type>, so the result type goes second
    const { object } = await cosmic.objects
      .findOne<{ type: string }, CosmicAboutPage>({ type: "about-page" })
      .status("published")
      .props(["metadata"]);

    return mapAboutPage(object);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load the about page from Cosmic:", error);
    return mapAboutPage(null);
  }
}
