import { cosmic } from "@/lib/cosmic";
import { mapApplicationsPage, type CosmicApplicationsPage } from "./applications-mapping";
import type { ApplicationsContent } from "./applications-types";

// Fetches the Applications page's deadlines, links and curriculum from Cosmic
// (same approach as app/home/home-data.ts). Object type and fields: see app/applications/README.md.

// Cosmic answers "no objects found" with a 404 error rather than an empty result.
function isNotFound(error: unknown): boolean {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

export async function getApplicationsPage(): Promise<ApplicationsContent> {
  try {
    // findOne's type parameters are <query type, result type>, so the result type goes second
    const { object } = await cosmic.objects
      .findOne<{ type: string }, { metadata?: CosmicApplicationsPage | null }>({ type: "applications-page" })
      .status("published")
      .props(["metadata"]);
    return mapApplicationsPage(object?.metadata);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load the applications page from Cosmic:", error);
    return mapApplicationsPage(null);
  }
}
