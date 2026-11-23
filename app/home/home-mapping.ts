import { defaultHomePage } from "./home-placeholders";
import type { HomeImage, HomePageContent, Program, Stat } from "./home-types";

// Converts Cosmic's home-page response into the types in home-types.ts. Kept separate from
// home-data.ts (which does the fetching) so it can be unit tested without Cosmic credentials.
// The Cosmic object type and fields this expects are listed in app/home/README.md.

// ---------- Expected Cosmic response shape ----------
// Every metafield is optional here: editors can leave fields blank. Whenever a field is missing,
// these will be filled out with placeholders in home-placeholders.ts.

export type CosmicImage = {
  url?: string;
  imgix_url?: string;
};

export type CosmicHomePage = {
  metadata?: {
    heading?: string | null;
    hero_image?: CosmicImage | null;
    hero_image_alt?: string | null;
    who_we_are_description?: string | null;
    who_we_are_image?: CosmicImage | null;
    who_we_are_image_alt?: string | null;
    stats?: { value?: string | null; label?: string | null }[] | null;
    programs?:
      | {
          title?: string | null;
          description?: string | null;
          image?: CosmicImage | null;
          image_alt?: string | null;
        }[]
      | null;
  } | null;
};

const DEFAULT_HERO_ALT = "YEP students and mentors";
const DEFAULT_WHO_ALT = "YEP students and mentors at a workshop";

// ---------- Helpers ----------

/** Trimmed text, or null when the field is missing or blank. */
function text(value: string | null | undefined): string | null {
  const trimmed = value == null ? "" : String(value).trim();
  return trimmed ? trimmed : null;
}

function mapImage(image: CosmicImage | null | undefined, alt: string): HomeImage | null {
  const url = image?.imgix_url || image?.url;
  return url ? { url, alt } : null;
}

/**
 * Splits a stat value into the parts CountUp animates: "17+" -> ("", 17, "+") and
 * "$1000+" -> ("$", 1000, "+"). When there's nothing to count, `value` is null and the
 * caller shows the text as typed.
 */
export function splitStatValue(value: string): {
  prefix: string;
  value: number | null;
  suffix: string;
} {
  const match = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return { prefix: "", value: null, suffix: value };

  const [, prefix, digits, suffix] = match;
  return { prefix, value: Number(digits.replace(/,/g, "")), suffix };
}

// ---------- Mapper ----------

/** Fills in any blank home-page field with its default. Pass null when there's no home-page object. */
export function mapHomePage(object: CosmicHomePage | null | undefined): HomePageContent {
  const metadata = object?.metadata ?? {};

  // A stat needs both halves to render ("17+" alone or a bare label isn't useful)
  const stats: Stat[] = (metadata.stats ?? [])
    .map((row) => ({ value: text(row?.value), label: text(row?.label) }))
    .filter((row): row is { value: string; label: string } => row.value !== null && row.label !== null)
    .map((row, i) => ({ id: `stat-${i + 1}`, value: row.value, label: row.label }));

  // A card without a title is skipped, the same way the About page skips nameless chapters
  const programs: Program[] = (metadata.programs ?? [])
    .filter((row) => text(row?.title) !== null)
    .map((row, i) => {
      const title = text(row.title)!;
      return {
        id: `program-${i + 1}`,
        title,
        description: text(row.description) ?? "",
        image: mapImage(row.image, text(row.image_alt) ?? `${title} students`),
      };
    });

  return {
    heading: text(metadata.heading) ?? defaultHomePage.heading,
    heroImage: mapImage(metadata.hero_image, text(metadata.hero_image_alt) ?? DEFAULT_HERO_ALT),
    whoWeAreDescription:
      text(metadata.who_we_are_description) ?? defaultHomePage.whoWeAreDescription,
    whoWeAreImage: mapImage(
      metadata.who_we_are_image,
      text(metadata.who_we_are_image_alt) ?? DEFAULT_WHO_ALT,
    ),
    stats: stats.length > 0 ? stats : defaultHomePage.stats,
    programs: programs.length > 0 ? programs : defaultHomePage.programs,
  };
}
