import { cosmic } from "@/lib/cosmic";
import {
  mapAlbum,
  mapMediaPage,
  type CosmicAlbum,
  type CosmicMediaPage,
} from "./media-mapping";
import { placeholderAlbums } from "./media-placeholders";
import type { Album, MediaPageContent } from "./media-types";

// Fetches the media page's content from Cosmic (same approach as app/marketplace/marketplace-data.ts).
// Object types and fields: see app/media/README.md.

// Cosmic answers "no objects found" with a 404 error rather than an empty list.
function isNotFound(error: unknown): boolean {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

/**
 * All published albums, in the order set in the Cosmic dashboard.
 * Falls back to the placeholder albums when there are none yet or Cosmic can't be reached,
 * so the page never breaks.
 */
export async function getAlbums(): Promise<Album[]> {
  try {
    const { objects } = await cosmic.objects
      .find<CosmicAlbum>({ type: "media-albums" })
      .status("published")
      .props(["id", "slug", "title", "metadata"])
      .sort("order")
      .limit(100);

    if (objects.length > 0) return objects.map(mapAlbum);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load media albums from Cosmic:", error);
  }

  return placeholderAlbums;
}

/** Hero photo, featured video and Instagram link; any blank field keeps its default. */
export async function getMediaPage(): Promise<MediaPageContent> {
  try {
    // findOne's type parameters are <query type, result type>, so the result type goes second
    const { object } = await cosmic.objects
      .findOne<{ type: string }, CosmicMediaPage>({ type: "media-page" })
      .status("published")
      .props(["metadata"]);

    return mapMediaPage(object);
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load the media page from Cosmic:", error);
    return mapMediaPage(null);
  }
}
