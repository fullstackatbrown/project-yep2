import { describe, expect, it } from "vitest";
import { mapAboutPage } from "./about-mapping";
import { CAROUSEL_SIZE, defaultAboutPage } from "./about-placeholders";

const image = (name: string) => ({
  url: `https://cdn.cosmicjs.com/${name}.jpg`,
  imgix_url: `https://imgix.cosmicjs.com/${name}.jpg`,
});

describe("mapAboutPage", () => {
  it("returns the placeholders when there's no about-page object", () => {
    expect(mapAboutPage(null)).toEqual(defaultAboutPage);
    expect(mapAboutPage({ metadata: null })).toEqual(defaultAboutPage);
  });

  it("keeps defaults for blank fields and empty repeaters", () => {
    const page = mapAboutPage({
      metadata: { heading: "   ", intro: "", missions: [], history: [{ text: " " }], chapters: [{ name: "" }] },
    });

    expect(page.heading).toBe(defaultAboutPage.heading);
    expect(page.intro).toBe(defaultAboutPage.intro);
    expect(page.missions).toEqual(defaultAboutPage.missions);
    expect(page.history).toEqual(defaultAboutPage.history);
    expect(page.chapters).toEqual(defaultAboutPage.chapters);
  });

  it("uses Cosmic's text and prefers the imgix image url", () => {
    const page = mapAboutPage({
      metadata: {
        hero_image: image("hero"),
        hero_image_alt: "Students pitching",
        heading: "Our heading",
        intro: "Our intro",
        missions: [{ text: "Mission A" }, { text: "" }, { text: "Mission B" }],
        history: [{ text: "Founded in 2010" }],
        chapters_description: "Chapters text",
        chapters: [{ name: "Brown", photo: image("brown") }, { name: "Yale" }],
      },
    });

    expect(page.heroImage).toEqual({ url: "https://imgix.cosmicjs.com/hero.jpg", alt: "Students pitching" });
    expect(page.heading).toBe("Our heading");
    expect(page.intro).toBe("Our intro");
    expect(page.missions).toEqual(["Mission A", "Mission B"]);
    expect(page.history).toEqual([{ id: "history-1", text: "Founded in 2010" }]);
    expect(page.chaptersDescription).toBe("Chapters text");
    expect(page.chapters).toEqual([
      { id: "chapter-1", name: "Brown", photo: { url: "https://imgix.cosmicjs.com/brown.jpg", alt: "Brown chapter" } },
      { id: "chapter-2", name: "Yale", photo: null },
    ]);
  });

  it("pads the carousel with placeholders up to five photos", () => {
    const page = mapAboutPage({
      metadata: { carousel_photos: [{ image: image("a"), alt: "Photo A" }, { alt: "no image, skipped" }] },
    });

    expect(page.carouselPhotos).toHaveLength(CAROUSEL_SIZE);
    expect(page.carouselPhotos[0]).toEqual({
      id: "photo-1",
      photo: { url: "https://imgix.cosmicjs.com/a.jpg", alt: "Photo A" },
    });
    expect(page.carouselPhotos.slice(1).every((tile) => tile.photo === null)).toBe(true);
  });

  it("caps the carousel at five photos", () => {
    const rows = Array.from({ length: 7 }, (_, i) => ({ image: image(`p${i}`) }));
    const page = mapAboutPage({ metadata: { carousel_photos: rows } });

    expect(page.carouselPhotos).toHaveLength(CAROUSEL_SIZE);
    expect(page.carouselPhotos.every((tile) => tile.photo !== null)).toBe(true);
    expect(page.carouselPhotos[0].photo?.alt).toBe("YEP students and mentors");
  });
});
