import { cosmic } from "@/lib/cosmic";
import { mapRoster, mapTeamPage, type CosmicTeamMember, type CosmicTeamPage } from "./team-mapping";
import { placeholderRoster } from "./team-placeholders";
import type { TeamPageContent, TeamRoster } from "./team-types";

// Fetches the Team page's content from Cosmic (same approach as app/media/media-data.ts).
// Object types and fields: see app/team/README.md.

// Cosmic answers "no objects found" with a 404 error rather than an empty list.
function isNotFound(error: unknown): boolean {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

/**
 * Leaders, team members and the filter pills, in the order set in the Cosmic dashboard.
 * Falls back to the placeholder roster when there are no published team-members yet
 * or Cosmic can't be reached, so the page never breaks.
 */
export async function getTeamRoster(): Promise<TeamRoster> {
  try {
    const { objects } = await cosmic.objects
      .find<CosmicTeamMember>({ type: "team-members" })
      .status("published")
      .props(["id", "slug", "title", "metadata"])
      .sort("order")
      .limit(200);

    if (objects.length > 0) return mapRoster(objects);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load team members from Cosmic:", error);
  }

  return placeholderRoster;
}

/** Group photo and its caption; any blank field keeps its default. */
export async function getTeamPage(): Promise<TeamPageContent> {
  try {
    // findOne's type parameters are <query type, result type>, so the result type goes second
    const { object } = await cosmic.objects
      .findOne<{ type: string }, CosmicTeamPage>({ type: "team-page" })
      .status("published")
      .props(["metadata"]);

    return mapTeamPage(object);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load the team page from Cosmic:", error);
    return mapTeamPage(null);
  }
}
