import type { HomePageContent } from "./home-types";

// Shown for any home-page field that isn't filled in on Cosmic (or when Cosmic can't be
// reached), so the page always has something to show. See app/home/README.md.

export const defaultHomePage: HomePageContent = {
  heading: "Support the next generation of entrepreneurs.",
  heroImage: null,
  whoWeAreDescription:
    "YEP!@Brown connects Brown University's resources with Providence's next generation of entrepreneurs.",
  whoWeAreImage: null,
  stats: [
    { id: "stat-1", value: "17+", label: "high schools in partnership" },
    { id: "stat-2", value: "115+", label: "high school entrepreneurs each year" },
    { id: "stat-3", value: "$1000+", label: "grants invested in students' businesses" },
  ],
  programs: [
    {
      id: "program-1",
      title: "YEP 1.0",
      description:
        "A 5–7 week after-school program where high schoolers learn the entrepreneurial process and build and pitch their own business ideas.",
      image: null,
    },
    {
      id: "program-2",
      title: "YEP 2.0",
      description:
        "For YEP 1.0 alumni: take your venture to the next level with continued mentorship from Brown students.",
      image: null,
    },
    {
      id: "program-3",
      title: "Summer Camp",
      description: "description description description description",
      image: null,
    },
  ],
};
