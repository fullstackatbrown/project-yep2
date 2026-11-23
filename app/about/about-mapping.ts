import { CAROUSEL_SIZE, defaultAboutPage } from "./about-placeholders";
import type { AboutImage, AboutPageContent, CarouselPhoto, Chapter, HistoryItem } from "./about-types";

// Converts Cosmic's about-page response into the types in about-types.ts. Kept separate from
// about-data.ts (which does the fetching) so it can be unit tested without Cosmic credentials.
// The Cosmic object type and fields this expects are listed in app/about/README.md.

// ---------- Expected Cosmic response shape ----------
// Every metafield is optional here: editors can leave fields blank. Whenever a field is missing, 
// these will be filled out with placeholders in about-placeholders.ts. 

export type CosmicImage = {
  url?: string;
  imgix_url?: string;
};

export type CosmicAboutPage = {
  metadata?: {
    hero_image?: CosmicImage | null;
    hero_image_alt?: string | null;
    heading?: string | null;
    intro?: string | null;
    missions?: { text?: string | null }[] | null;
    carousel_photos?: { image?: CosmicImage | null; alt?: string | null }[] | null;
    history?: { text?: string | null }[] | null;
    chapters_description?: string | null;
    chapters?: { name?: string | null; photo?: CosmicImage | null }[] | null;
  } | null;
};

const DEFAULT_HERO_ALT = "High school students taking part in the Young Entrepreneurs Program";
const DEFAULT_CAROUSEL_ALT = "YEP students and mentors";

// ---------- Helpers ----------

/** Trimmed text, or null when the field is missing or blank. */
function text(value: string | null | undefined): string | null {
  const trimmed = value == null ? "" : String(value).trim();
  return trimmed ? trimmed : null;
}

function mapImage(image: CosmicImage | null | undefined, alt: string): AboutImage | null {
  const url = image?.imgix_url || image?.url;
  return url ? { url, alt } : null;
}

// ---------- Mapper ----------

/** Fills in any blank about-page field with its default. Pass null when there's no about-page object. */
export function mapAboutPage(object: CosmicAboutPage | null | undefined): AboutPageContent {
  const metadata = object?.metadata ?? {};

  const missions = (metadata.missions ?? [])
    .map((row) => text(row?.text))
    .filter((mission): mission is string => mission !== null);

  // Keep the first CAROUSEL_SIZE photos that have an image, then pad with placeholders
  const photos: CarouselPhoto[] = (metadata.carousel_photos ?? [])
    .map((row) => mapImage(row?.image, text(row?.alt) ?? DEFAULT_CAROUSEL_ALT))
    .filter((photo): photo is AboutImage => photo !== null)
    .slice(0, CAROUSEL_SIZE)
    .map((photo, i) => ({ id: `photo-${i + 1}`, photo }));
  const carouselPhotos = [...photos, ...defaultAboutPage.carouselPhotos.slice(photos.length)];

  const history: HistoryItem[] = (metadata.history ?? [])
    .map((row) => text(row?.text))
    .filter((item): item is string => item !== null)
    .map((item, i) => ({ id: `history-${i + 1}`, text: item }));

  const chapters: Chapter[] = (metadata.chapters ?? [])
    .filter((row) => text(row?.name) !== null)
    .map((row, i) => {
      const name = text(row.name)!;
      return { id: `chapter-${i + 1}`, name, photo: mapImage(row.photo, `${name} chapter`) };
    });

  return {
    heroImage: mapImage(metadata.hero_image, text(metadata.hero_image_alt) ?? DEFAULT_HERO_ALT),
    heading: text(metadata.heading) ?? defaultAboutPage.heading,
    intro: text(metadata.intro) ?? defaultAboutPage.intro,
    missions: missions.length > 0 ? missions : defaultAboutPage.missions,
    carouselPhotos,
    history: history.length > 0 ? history : defaultAboutPage.history,
    chaptersDescription: text(metadata.chapters_description) ?? defaultAboutPage.chaptersDescription,
    chapters: chapters.length > 0 ? chapters : defaultAboutPage.chapters,
  };
}
