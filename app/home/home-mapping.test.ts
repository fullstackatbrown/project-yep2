import { describe, expect, it } from "vitest";
import { mapHomePage, splitStatValue } from "./home-mapping";
import { defaultHomePage } from "./home-placeholders";

const image = (name: string) => ({
  url: `https://cdn.cosmicjs.com/${name}.jpg`,
  imgix_url: `https://imgix.cosmicjs.com/${name}.jpg`,
});

describe("mapHomePage", () => {
  it("returns the placeholders when there's no home-page object", () => {
    expect(mapHomePage(null)).toEqual(defaultHomePage);
    expect(mapHomePage({ metadata: null })).toEqual(defaultHomePage);
  });

  it("keeps defaults for blank fields and empty repeaters", () => {
    const page = mapHomePage({
      metadata: {
        heading: "   ",
        who_we_are_description: "",
        stats: [],
        programs: [{ title: " " }],
      },
    });

    expect(page.heading).toBe(defaultHomePage.heading);
    expect(page.whoWeAreDescription).toBe(defaultHomePage.whoWeAreDescription);
    expect(page.stats).toEqual(defaultHomePage.stats);
    expect(page.programs).toEqual(defaultHomePage.programs);
  });

  it("uses Cosmic's text and prefers the imgix image url", () => {
    const page = mapHomePage({
      metadata: {
        heading: "Where Providence's young founders begin.",
        hero_image: image("hero"),
        hero_image_alt: "Students celebrating",
        who_we_are_description: "Who we are",
        who_we_are_image: image("who"),
        who_we_are_image_alt: "Students in a workshop",
        stats: [{ value: "17+", label: "high schools" }],
        programs: [{ title: "YEP 1.0", description: "Intro program", image: image("yep1") }],
      },
    });

    expect(page.heading).toBe("Where Providence's young founders begin.");
    expect(page.heroImage).toEqual({
      url: "https://imgix.cosmicjs.com/hero.jpg",
      alt: "Students celebrating",
    });
    expect(page.whoWeAreDescription).toBe("Who we are");
    expect(page.whoWeAreImage).toEqual({
      url: "https://imgix.cosmicjs.com/who.jpg",
      alt: "Students in a workshop",
    });
    expect(page.stats).toEqual([{ id: "stat-1", value: "17+", label: "high schools" }]);
    expect(page.programs).toEqual([
      {
        id: "program-1",
        title: "YEP 1.0",
        description: "Intro program",
        image: { url: "https://imgix.cosmicjs.com/yep1.jpg", alt: "YEP 1.0 students" },
      },
    ]);
  });

  it("keeps repeater items in dashboard order and numbers their ids", () => {
    const page = mapHomePage({
      metadata: {
        stats: [
          { value: "17+", label: "high schools in partnership" },
          { value: "115+", label: "high school entrepreneurs each year" },
        ],
        programs: [{ title: "B" }, { title: "A" }],
      },
    });

    expect(page.stats.map((stat) => stat.id)).toEqual(["stat-1", "stat-2"]);
    expect(page.stats[1].value).toBe("115+");
    expect(page.programs.map((program) => program.title)).toEqual(["B", "A"]);
    expect(page.programs[0].description).toBe("");
    expect(page.programs[1].id).toBe("program-2");
  });

  it("skips stats missing a value or label, and programs missing a title", () => {
    const page = mapHomePage({
      metadata: {
        stats: [
          { value: "17+", label: "high schools" },
          { value: "115+" },
          { label: "no value" },
        ],
        programs: [{ title: "YEP 1.0" }, { description: "no title" }, { title: " " }],
      },
    });

    expect(page.stats).toEqual([{ id: "stat-1", value: "17+", label: "high schools" }]);
    expect(page.programs).toHaveLength(1);
    expect(page.programs[0].title).toBe("YEP 1.0");
  });

  it("uses a default alt when an image has no alt text", () => {
    const page = mapHomePage({
      metadata: {
        hero_image: image("hero"),
        who_we_are_image: image("who"),
        programs: [{ title: "Summer Camp", image: image("camp") }],
      },
    });

    expect(page.heroImage?.alt).toBe("YEP students and mentors");
    expect(page.whoWeAreImage?.alt).toBe("YEP students and mentors at a workshop");
    expect(page.programs[0].image?.alt).toBe("Summer Camp students");
  });

  it("keeps a missing image as null so the page shows its empty box", () => {
    const page = mapHomePage({ metadata: { programs: [{ title: "YEP 2.0", image: null }] } });

    expect(page.heroImage).toBeNull();
    expect(page.whoWeAreImage).toBeNull();
    expect(page.programs[0].image).toBeNull();
  });
});

describe("splitStatValue", () => {
  it("splits the number out of the value so CountUp can animate it", () => {
    expect(splitStatValue("17+")).toEqual({ prefix: "", value: 17, suffix: "+" });
    expect(splitStatValue("115+")).toEqual({ prefix: "", value: 115, suffix: "+" });
    expect(splitStatValue("$1000+")).toEqual({ prefix: "$", value: 1000, suffix: "+" });
    expect(splitStatValue("$1k+")).toEqual({ prefix: "$", value: 1, suffix: "k+" });
  });

  it("handles thousands separators and decimals", () => {
    expect(splitStatValue("1,000+")).toEqual({ prefix: "", value: 1000, suffix: "+" });
    expect(splitStatValue("$2.5k")).toEqual({ prefix: "$", value: 2.5, suffix: "k" });
  });

  it("returns null when there's no number to count", () => {
    expect(splitStatValue("many")).toEqual({ prefix: "", value: null, suffix: "many" });
    expect(splitStatValue("")).toEqual({ prefix: "", value: null, suffix: "" });
  });
});
