import { describe, expect, it } from "vitest";
import { defaultMediaPage, mapAlbum, mapMediaPage, type CosmicAlbum } from "./media-mapping";

const fullAlbum: CosmicAlbum = {
  id: "abc123",
  slug: "demo-day",
  title: "Demo Day",
  metadata: {
    category: "YEP 2.0",
    season: "Fall 2026",
    cover_image: { url: "https://cdn.cosmicjs.com/cover.jpg", imgix_url: "https://imgix.cosmicjs.com/cover.jpg" },
    cover_image_alt: "Students on stage",
    photos: [
      {
        image: { imgix_url: "https://imgix.cosmicjs.com/1.jpg" },
        alt: "A student pitching",
        shape: "tall",
        caption: "Final pitches",
        credit: "Sam",
        student_name: "Ada",
        student_business: "Ada's Candles",
        student_email: "ada@example.com",
        student_linkedin: "https://linkedin.com/in/ada",
        marketplace_slug: "adas-candles",
      },
    ],
  },
};

describe("mapAlbum", () => {
  it("maps every field of a filled-in album", () => {
    expect(mapAlbum(fullAlbum)).toEqual({
      id: "abc123",
      title: "Demo Day",
      category: "YEP 2.0",
      season: "Fall 2026",
      cover: { url: "https://imgix.cosmicjs.com/cover.jpg", alt: "Students on stage" },
      photos: [
        {
          id: "demo-day-1",
          image: { url: "https://imgix.cosmicjs.com/1.jpg", alt: "A student pitching" },
          shape: "tall",
          caption: "Final pitches",
          credit: "Sam",
          student: {
            name: "Ada",
            business: "Ada's Candles",
            email: "ada@example.com",
            linkedin: "https://linkedin.com/in/ada",
            marketplaceSlug: "adas-candles",
          },
        },
      ],
    });
  });

  it("uses url when there's no imgix_url", () => {
    const album = mapAlbum({ ...fullAlbum, metadata: { cover_image: { url: "https://cdn.cosmicjs.com/c.jpg" } } });
    expect(album.cover?.url).toBe("https://cdn.cosmicjs.com/c.jpg");
  });

  it("turns blank fields into null and leaves out the student without a name", () => {
    const album = mapAlbum({
      id: "x",
      slug: "empty",
      title: "Empty",
      metadata: {
        cover_image: null,
        photos: [{ image: null, caption: "  ", credit: "", student_business: "No name given" }],
      },
    });

    expect(album.category).toBe("");
    expect(album.season).toBe("");
    expect(album.cover).toBeNull();
    expect(album.photos[0]).toEqual({
      id: "empty-1",
      image: null,
      shape: "square",
      caption: null,
      credit: null,
      student: null,
    });
  });

  it("handles a missing metadata object", () => {
    expect(mapAlbum({ id: "x", slug: "bare", title: "Bare" }).photos).toEqual([]);
  });

  it.each([
    ["an unknown shape", "huge", "square"],
    ["a capitalized shape", "Wide", "wide"],
    ["a { key, value } select", { key: "tall", value: "tall" }, "tall"],
  ])("maps %s", (_label, shape, expected) => {
    const album = mapAlbum({ ...fullAlbum, metadata: { photos: [{ shape }] } });
    expect(album.photos[0].shape).toBe(expected);
  });

  it("reads a { key, value } category", () => {
    const album = mapAlbum({ ...fullAlbum, metadata: { category: { key: "workshops", value: "Workshops" } } });
    expect(album.category).toBe("Workshops");
  });

  it("falls back to the caption, then the album title, for alt text", () => {
    const album = mapAlbum({
      ...fullAlbum,
      metadata: {
        photos: [
          { image: { url: "https://x/1.jpg" }, caption: "Booth setup" },
          { image: { url: "https://x/2.jpg" } },
        ],
      },
    });
    expect(album.photos.map((photo) => photo.image?.alt)).toEqual(["Booth setup", "Demo Day, photo 2"]);
  });
});

describe("mapMediaPage", () => {
  it("returns the defaults when there's no media-page object", () => {
    expect(mapMediaPage(null)).toEqual(defaultMediaPage);
  });

  it("keeps defaults for blank fields and uses the filled-in ones", () => {
    const page = mapMediaPage({
      metadata: {
        hero_image: { imgix_url: "https://imgix.cosmicjs.com/hero.jpg" },
        hero_image_alt: "Students at the marketplace",
        video_embed_url: "https://www.youtube.com/embed/abc",
        video_title: "",
        instagram_url: "https://instagram.com/yep",
      },
    });

    expect(page).toEqual({
      heroImage: { url: "https://imgix.cosmicjs.com/hero.jpg", alt: "Students at the marketplace" },
      video: {
        embedUrl: "https://www.youtube.com/embed/abc",
        title: defaultMediaPage.video.title,
        description: defaultMediaPage.video.description,
      },
      instagramUrl: "https://instagram.com/yep",
    });
  });
});
