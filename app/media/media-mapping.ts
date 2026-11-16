import type { Album, MediaImage, MediaPageContent, Photo, StudentContact } from "./media-types";

// Converts Cosmic responses into the types in media-types.ts. Kept separate from media-data.ts
// (which does the fetching) so it can be unit tested without Cosmic credentials.
// The Cosmic object types and fields these expect are listed in app/media/README.md.

// ---------- Expected Cosmic response shapes ----------
// Every metafield is optional here: editors can leave fields blank, and Cosmic may send
// "" or leave the key out entirely.

export type CosmicImage = {
  url?: string;
  imgix_url?: string;
};

// One row of an album's "photos" repeater
export type CosmicPhotoRow = {
  image?: CosmicImage | null;
  alt?: string | null;
  shape?: string | { key?: string; value?: string } | null;
  caption?: string | null;
  credit?: string | null;
  student_name?: string | null;
  student_business?: string | null;
  student_email?: string | null;
  student_linkedin?: string | null;
  marketplace_slug?: string | null;
};

export type CosmicAlbum = {
  id: string;
  slug: string;
  title: string;
  metadata?: {
    category?: string | { key?: string; value?: string } | null;
    season?: string | null;
    cover_image?: CosmicImage | null;
    cover_image_alt?: string | null;
    photos?: CosmicPhotoRow[] | null;
  } | null;
};

export type CosmicMediaPage = {
  metadata?: {
    hero_image?: CosmicImage | null;
    hero_image_alt?: string | null;
    video_embed_url?: string | null;
    video_title?: string | null;
    video_description?: string | null;
    instagram_url?: string | null;
  } | null;
};

// What the page shows for any media-page field that isn't filled in on Cosmic.
export const defaultMediaPage: MediaPageContent = {
  heroImage: null,
  video: {
    embedUrl: null,
    title: "<Insert Title of Video Here>",
    description:
      "Photos and videos from our programs, workshops, marketplaces, and the businesses our students build.",
  },
  instagramUrl: "#",
};

// ---------- Helpers ----------

/** Trimmed text, or null when the field is missing or blank. */
function text(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/**
 * Select-dropdown fields come back as a plain string, or as { key, value } depending on
 * the field's settings; accept both.
 */
function selectValue(value: string | { key?: string; value?: string } | null | undefined): string | null {
  if (typeof value === "string") return text(value);
  return text(value?.value) ?? text(value?.key);
}

export function mapImage(image: CosmicImage | null | undefined, alt: string): MediaImage | null {
  const url = image?.imgix_url || image?.url;
  return url ? { url, alt } : null;
}

const shapes: Photo["shape"][] = ["tall", "square", "wide"];

function mapShape(value: CosmicPhotoRow["shape"]): Photo["shape"] {
  const shape = selectValue(value)?.toLowerCase();
  return shapes.find((s) => s === shape) ?? "square";
}

/** The "Student business" badge only appears when the row names a student. */
function mapStudent(row: CosmicPhotoRow): StudentContact | null {
  const name = text(row.student_name);
  if (!name) return null;

  return {
    name,
    business: text(row.student_business) ?? "",
    email: text(row.student_email),
    linkedin: text(row.student_linkedin),
    marketplaceSlug: text(row.marketplace_slug),
  };
}

// ---------- Mappers ----------

export function mapAlbum(object: CosmicAlbum): Album {
  const metadata = object.metadata ?? {};
  const title = text(object.title) ?? "Untitled album";

  const photos = (metadata.photos ?? []).map((row, i): Photo => {
    const caption = text(row.caption);
    return {
      id: `${object.slug}-${i + 1}`,
      // Alt text falls back to the caption, then the album title, so it's never empty
      image: mapImage(row.image, text(row.alt) ?? caption ?? `${title}, photo ${i + 1}`),
      shape: mapShape(row.shape),
      caption,
      credit: text(row.credit),
      student: mapStudent(row),
    };
  });

  return {
    id: object.id,
    title,
    category: selectValue(metadata.category) ?? "",
    season: text(metadata.season) ?? "",
    cover: mapImage(metadata.cover_image, text(metadata.cover_image_alt) ?? title),
    photos,
  };
}

/** Fills in any blank media-page field with the default. Pass null when there's no media-page object. */
export function mapMediaPage(object: CosmicMediaPage | null | undefined): MediaPageContent {
  const metadata = object?.metadata ?? {};

  return {
    heroImage: mapImage(metadata.hero_image, text(metadata.hero_image_alt) ?? ""),
    video: {
      embedUrl: text(metadata.video_embed_url),
      title: text(metadata.video_title) ?? defaultMediaPage.video.title,
      description: text(metadata.video_description) ?? defaultMediaPage.video.description,
    },
    instagramUrl: text(metadata.instagram_url) ?? defaultMediaPage.instagramUrl,
  };
}
