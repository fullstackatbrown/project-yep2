import { describe, expect, it } from "vitest";
import {
  defaultTeamPage,
  formatClassYear,
  mapRoster,
  mapTeamDescriptions,
  mapTeamPage,
  type CosmicTeamMember,
} from "./team-mapping";

const leader: CosmicTeamMember = {
  id: "l1",
  slug: "ada-lovelace",
  title: "Ada Lovelace",
  metadata: {
    leadership: true,
    role: "Co-President",
    bio: "Nice to meet y'all!",
    photo: { url: "https://cdn.cosmicjs.com/ada.jpg", imgix_url: "https://imgix.cosmicjs.com/ada.jpg" },
  },
};

function member(id: string, team: string | null, extra: Partial<NonNullable<CosmicTeamMember["metadata"]>> = {}): CosmicTeamMember {
  return { id, slug: id, title: `Person ${id}`, metadata: { leadership: false, role: "Director", team, class_year: "2027", ...extra } };
}

describe("mapRoster", () => {
  it("puts leadership people in leaders and everyone else in members", () => {
    const roster = mapRoster([leader, member("m1", "Marketing")]);

    expect(roster.leaders).toEqual([
      {
        id: "l1",
        name: "Ada Lovelace",
        role: "Co-President",
        bio: "Nice to meet y'all!",
        photo: { url: "https://imgix.cosmicjs.com/ada.jpg", alt: "Ada Lovelace" },
      },
    ]);
    expect(roster.members).toEqual([
      { id: "m1", name: "Person m1", role: "Director", team: "Marketing", classYear: "27", photo: null },
    ]);
  });

  it("builds the filter pills from each distinct team, in first-appearance order", () => {
    const roster = mapRoster([
      member("a", "Finance"),
      member("b", "Marketing"),
      member("c", "Finance"),
      member("d", null),
      member("e", "  "),
    ]);
    expect(roster.teams).toEqual(["Finance", "Marketing"]);
  });

  it("leaves leaders out of the pills even if they have a team", () => {
    const roster = mapRoster([{ ...leader, metadata: { ...leader.metadata, team: "Board" } }, member("m", "Ops")]);
    expect(roster.teams).toEqual(["Ops"]);
  });

  it("treats a missing or off switch as a team member, and the text 'true' as on", () => {
    const roster = mapRoster([
      { id: "x", slug: "x", title: "X", metadata: null },
      { id: "y", slug: "y", title: "Y", metadata: { leadership: "true" } },
    ]);
    expect(roster.members.map((m) => m.id)).toEqual(["x"]);
    expect(roster.leaders.map((l) => l.id)).toEqual(["y"]);
  });

  it("turns blank fields into null and never leaves the name empty", () => {
    const roster = mapRoster([{ id: "z", slug: "z", title: "  ", metadata: { role: "", team: "", class_year: "", photo: {} } }]);
    expect(roster.members[0]).toEqual({ id: "z", name: "Unnamed", role: null, team: null, classYear: null, photo: null });
  });

  it("returns empty lists for no objects", () => {
    expect(mapRoster([])).toEqual({ leaders: [], members: [], teams: [] });
  });
});

describe("formatClassYear", () => {
  it.each([
    ["2026", "26"],
    ["26", "26"],
    ["'26", "26"],
    ["’26", "26"],
    [2028, "28"],
    ["  2027 ", "27"],
    ["Grad", "Grad"],
    ["", null],
    [null, null],
    [undefined, null],
  ])("%j -> %j", (input, expected) => {
    expect(formatClassYear(input)).toBe(expected);
  });
});

describe("mapTeamPage", () => {
  it("maps a filled-in team-page", () => {
    expect(
      mapTeamPage({
        metadata: {
          group_photo: { imgix_url: "https://imgix.cosmicjs.com/group.jpg" },
          group_photo_alt: "Everyone at Demo Day",
          group_photo_caption: "Our team, Fall 2026",
        },
      }),
    ).toEqual({
      groupPhoto: { url: "https://imgix.cosmicjs.com/group.jpg", alt: "Everyone at Demo Day" },
      groupPhotoCaption: "Our team, Fall 2026",
    });
  });

  describe("mapTeamDescriptions", () => {
    it("maps descriptions by the exact team title and trims whitespace", () => {
      expect(
        mapTeamDescriptions([
          { title: " Marketing ", metadata: { description: "  We support student ventures.  " } },
        ]),
      ).toEqual([{ team: "Marketing", description: "We support student ventures." }]);
    });

    it("ignores entries with a blank title or description", () => {
      expect(
        mapTeamDescriptions([
          { title: "Marketing", metadata: { description: " " } },
          { title: " ", metadata: { description: "A description" } },
        ]),
      ).toEqual([]);
    });
  });

  it("falls back to the defaults when there's no object or the fields are blank", () => {
    expect(mapTeamPage(null)).toEqual(defaultTeamPage);
    expect(mapTeamPage({ metadata: { group_photo_caption: " " } })).toEqual(defaultTeamPage);
  });

  it("gives the group photo a default alt text", () => {
    expect(mapTeamPage({ metadata: { group_photo: { url: "https://cdn.cosmicjs.com/g.jpg" } } }).groupPhoto).toEqual({
      url: "https://cdn.cosmicjs.com/g.jpg",
      alt: "The YEP student team",
    });
  });
});
