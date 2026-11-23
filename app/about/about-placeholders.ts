import type { AboutPageContent } from "./about-types";

// Shown for any about-page field that isn't filled in on Cosmic (or when Cosmic can't be
// reached), so the page always has something to show. See app/about/README.md.

/** How many photos the scrolling strip shows. Extra Cosmic photos are ignored; missing ones are placeholders. */
export const CAROUSEL_SIZE = 5;

export const defaultAboutPage: AboutPageContent = {
  heroImage: null,
  heading: "Entrepreneurship education, open to every student.",
  intro:
    "YEP! is a free entrepreneurship education program for high school students from under-resourced schools, hosted at universities globally.",
  missions: [
    "Develop capable entrepreneurs who will grow the resources and wealth of their respective communities.",
    "Grow its participants’, aka you guys! Confidence.",
    "Improve the relationship between universities and their local community.",
  ],
  carouselPhotos: Array.from({ length: CAROUSEL_SIZE }, (_, i) => ({
    id: `placeholder-photo-${i + 1}`,
    photo: null,
  })),
  history: [1, 2, 3, 4].map((n) => ({ id: `placeholder-history-${n}`, text: "Description" })),
  chaptersDescription: "Description",
  chapters: [1, 2, 3, 4, 5].map((n) => ({
    id: `placeholder-chapter-${n}`,
    name: "Chapter name",
    photo: null,
  })),
};
