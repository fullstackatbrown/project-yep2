import { describe, expect, it } from "vitest";
import { defaultApplicationsPage, mapApplicationsPage } from "./applications-mapping";

describe("mapApplicationsPage", () => {
  it("shows the client's current links, deadlines and curriculum when there's no Cosmic object", () => {
    const content = mapApplicationsPage(null);
    expect(content.yep1Link).toBe(defaultApplicationsPage.yep1_link);
    expect(content.yep2Link).toBe(defaultApplicationsPage.yep2_link);
    expect(content.highSchoolDeadline).toBe(defaultApplicationsPage.high_school_deadline);
    expect(content.collegeLink).toBe(defaultApplicationsPage.college_link);
    expect(content.collegeDeadline).toBe(defaultApplicationsPage.college_deadline);
    expect(content.curriculum).toHaveLength(8);
    expect(content.curriculum[0]).toEqual({ title: "Ideation", description: "Turn your passions and ideas into a business!" });
  });

  it("uses what's on Cosmic, trimmed", () => {
    expect(
      mapApplicationsPage({
        yep1_link: " https://forms.gle/one ",
        yep2_link: "https://forms.gle/two",
        high_school_deadline: "APPLY BY: May 1",
        college_link: "https://forms.gle/three",
        college_deadline: "APPLY BY: May 5",
        curriculum: [{ title: "Kickoff", description: "Meet everyone." }],
      }),
    ).toEqual({
      yep1Link: "https://forms.gle/one",
      yep2Link: "https://forms.gle/two",
      highSchoolDeadline: "APPLY BY: May 1",
      collegeLink: "https://forms.gle/three",
      collegeDeadline: "APPLY BY: May 5",
      curriculum: [{ title: "Kickoff", description: "Meet everyone." }],
    });
  });

  it("hides cleared links and deadlines instead of bringing back the old ones", () => {
    const content = mapApplicationsPage({ yep1_link: "", yep2_link: "  ", high_school_deadline: "", college_link: null });
    expect(content.yep1Link).toBeNull();
    expect(content.yep2Link).toBeNull();
    expect(content.highSchoolDeadline).toBeNull();
    expect(content.collegeLink).toBeNull();
    expect(content.collegeDeadline).toBeNull();
  });

  it("skips empty weeks, and falls back to the default curriculum if none are left", () => {
    expect(mapApplicationsPage({ curriculum: [{ title: "", description: " " }, { description: "Only text" }] }).curriculum).toEqual([
      { title: null, description: "Only text" },
    ]);
    expect(mapApplicationsPage({ curriculum: [] }).curriculum).toHaveLength(8);
  });
});
