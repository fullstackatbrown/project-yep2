import type { Leader, Member, TeamRoster } from "./team-types";

// Shown when Cosmic has no published team-members yet, or can't be reached,
// so the page always has something to show. See app/team/README.md.

const placeholderLeaders: Leader[] = [1, 2].map((n) => ({
  id: `placeholder-leader-${n}`,
  name: "Name",
  role: "Co-President",
  bio: "Nice to meet ya’ll! I’m the Co-President of YEP",
  photo: null,
}));

const placeholderTeams = [1, 2, 3, 4, 5, 6].map((n) => `[Team ${n}]`);

// Two directors per team
const placeholderMembers: Member[] = placeholderTeams.flatMap((team, t) =>
  [1, 2].map((n) => ({
    id: `placeholder-member-${t + 1}-${n}`,
    name: "[Name]",
    role: `${team} Director`,
    team,
    classYear: "[YY]",
    photo: null,
  })),
);

export const placeholderRoster: TeamRoster = {
  leaders: placeholderLeaders,
  members: placeholderMembers,
  teams: placeholderTeams,
};
