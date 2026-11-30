import content from "./applications-content.json";
import type { ApplicationsContent, CurriculumWeek } from "./applications-types";

// Converts Cosmic's applications-page response into the type in applications-types.ts. Kept
// separate from applications-data.ts (which does the fetching) so it can be unit tested without
// Cosmic credentials. The Cosmic object type and fields this expects are in app/applications/README.md.

// Every metafield is optional: editors can leave fields blank, and Cosmic may send "" or leave
// the key out entirely.
export type CosmicApplicationsPage = {
  yep1_link?: string | null;
  yep2_link?: string | null;
  high_school_deadline?: string | null;
  college_link?: string | null;
  college_deadline?: string | null;
  curriculum?: { title?: string | null; description?: string | null }[] | null;
};

// The client's current links, deadlines and curriculum. Shown until the applications-page object
// exists on Cosmic; scripts/seed-applications.mjs copies the same file into Cosmic.
export const defaultApplicationsPage: CosmicApplicationsPage = content.metadata;

/** Trimmed text, or null when the field is missing or blank. */
function text(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function mapCurriculum(rows: CosmicApplicationsPage["curriculum"]): CurriculumWeek[] {
  return (rows ?? [])
    .map((row) => ({ title: text(row.title), description: text(row.description) }))
    .filter((week) => week.title || week.description);
}

/**
 * Pass null when there's no applications-page object. A cleared link or deadline is hidden
 * rather than replaced, so an old form or date never comes back by accident.
 */
export function mapApplicationsPage(metadata: CosmicApplicationsPage | null | undefined): ApplicationsContent {
  const m = metadata ?? defaultApplicationsPage;
  const curriculum = mapCurriculum(m.curriculum);

  return {
    yep1Link: text(m.yep1_link),
    yep2Link: text(m.yep2_link),
    highSchoolDeadline: text(m.high_school_deadline),
    collegeLink: text(m.college_link),
    collegeDeadline: text(m.college_deadline),
    curriculum: curriculum.length ? curriculum : mapCurriculum(defaultApplicationsPage.curriculum),
  };
}
