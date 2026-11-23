import type { Leader, Member, TeamDescription, TeamImage, TeamPageContent, TeamRoster } from "./team-types";

// Converts Cosmic responses into the types in team-types.ts. Kept separate from team-data.ts
// (which does the fetching) so it can be unit tested without Cosmic credentials.
// The Cosmic object types and fields these expect are listed in app/team/README.md.

// ---------- Expected Cosmic response shapes ----------
// Every metafield is optional here: editors can leave fields blank, and Cosmic may send
// "" or leave the key out entirely.

export type CosmicImage = {
  url?: string;
  imgix_url?: string;
};

export type CosmicTeamMember = {
  id: string;
  slug: string;
  title: string; // the person's name
  metadata?: {
    leadership?: boolean | string | null; // Switch: on = Leadership section, off = team grid
    role?: string | null;
    team?: string | null;
    class_year?: string | number | null;
    bio?: string | null;
    photo?: CosmicImage | null;
  } | null;
};

export type CosmicTeamPage = {
  metadata?: {
    group_photo?: CosmicImage | null;
    group_photo_alt?: string | null;
    group_photo_caption?: string | null;
  } | null;
};

export type CosmicTeamDescription = {
  title: string;
  metadata?: {
    description?: string | null;
  } | null;
};

// What the page shows for any team-page field that isn't filled in on Cosmic.
export const defaultTeamPage: TeamPageContent = {
  groupPhoto: null,
  groupPhotoCaption: "Group Photo of our YEP Team, <Insert Date Here>",
};

const DEFAULT_GROUP_PHOTO_ALT = "The YEP student team";

// ---------- Helpers ----------

/** Trimmed text, or null when the field is missing or blank. */
function text(value: string | number | null | undefined): string | null {
  const trimmed = value == null ? "" : String(value).trim();
  return trimmed ? trimmed : null;
}

function mapImage(image: CosmicImage | null | undefined, alt: string): TeamImage | null {
  const url = image?.imgix_url || image?.url;
  return url ? { url, alt } : null;
}

/** Switch fields come back as a boolean; accept "true" too in case the field was set up as text. */
function isOn(value: boolean | string | null | undefined): boolean {
  return value === true || (typeof value === "string" && value.trim().toLowerCase() === "true");
}

/** "2026", "26", "'26" and "’26" all become "26". Anything else is shown as typed. */
export function formatClassYear(value: string | number | null | undefined): string | null {
  const year = text(value)?.replace(/^['’‘]/, "");
  if (!year) return null;
  return /^\d{4}$/.test(year) ? year.slice(2) : year;
}

// ---------- Mappers ----------

/**
 * Splits the published team-members into the Leadership cards and the team grid.
 * The filter pills are each distinct `team`, in the order they first appear
 * (so the order of objects in the Cosmic dashboard sets the order of the pills).
 */
export function mapRoster(objects: CosmicTeamMember[]): TeamRoster {
  const leaders: Leader[] = [];
  const members: Member[] = [];

  for (const object of objects) {
    const metadata = object.metadata ?? {};
    const name = text(object.title) ?? "Unnamed";
    const photo = mapImage(metadata.photo, name);
    const role = text(metadata.role);

    if (isOn(metadata.leadership)) {
      leaders.push({ id: object.id, name, role, bio: text(metadata.bio), photo });
    } else {
      members.push({
        id: object.id,
        name,
        role,
        team: text(metadata.team),
        classYear: formatClassYear(metadata.class_year),
        photo,
      });
    }
  }

  const teams = [...new Set(members.map((m) => m.team).filter((team): team is string => team !== null))];

  return { leaders, members, teams };
}

/** Keeps only descriptions with both a team title and nonblank description. */
export function mapTeamDescriptions(objects: CosmicTeamDescription[]): TeamDescription[] {
  return objects.flatMap((object) => {
    const team = text(object.title);
    const description = text(object.metadata?.description);
    return team && description ? [{ team, description }] : [];
  });
}

/** Fills in any blank team-page field with the default. Pass null when there's no team-page object. */
export function mapTeamPage(object: CosmicTeamPage | null | undefined): TeamPageContent {
  const metadata = object?.metadata ?? {};

  return {
    groupPhoto: mapImage(metadata.group_photo, text(metadata.group_photo_alt) ?? DEFAULT_GROUP_PHOTO_ALT),
    groupPhotoCaption: text(metadata.group_photo_caption) ?? defaultTeamPage.groupPhotoCaption,
  };
}
