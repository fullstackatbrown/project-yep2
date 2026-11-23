// What the Team page renders. team-mapping.ts converts Cosmic's responses into these.

export type TeamImage = {
  url: string;
  alt: string;
};

/** A card in the "Our teams" grid. */
export type Member = {
  id: string;
  name: string;
  role: string | null; // e.g. "Marketing Director"
  team: string | null; // the filter pill this card appears under
  classYear: string | null; // two digits, shown as ’26
  photo: TeamImage | null; // null shows the "[Photo]" placeholder
};

/** A card in the Leadership section. */
export type Leader = {
  id: string;
  name: string;
  role: string | null; // e.g. "Co-President"
  bio: string | null;
  photo: TeamImage | null;
};

export type TeamRoster = {
  leaders: Leader[];
  members: Member[];
  teams: string[]; // filter pills, in order
};

export type TeamDescription = {
  team: string;
  description: string;
};

export type TeamPageContent = {
  groupPhoto: TeamImage | null;
  groupPhotoCaption: string;
};
