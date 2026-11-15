import type { Album, Photo, StudentContact } from "./media-types";

// Placeholder gallery content. Once these albums are actually in Cosmic, replace this file
// with a fetch that maps Cosmic objects to these types, like app/marketplace/marketplace-data.ts.

// Filter buttons in the Albums section, in display order ("All" is added automatically).
export const categories = [
  "YEP 1.0",
  "YEP 2.0",
  "Summer Camp",
  "Workshops",
  "Marketplace",
  "Student Businesses",
];

// Repeating tile shapes so placeholder albums look like a real masonry grid. `placeholderPhotos()`
// cycles through this list, which makes the heights look random.
const shapes: Photo["shape"][] = ["tall", "square", "wide", "tall", "square", "tall", "wide", "tall"];

// Two example contacts: one with every field filled in, one with some fields missing,
// so both versions of the pop-out card can be checked.
const sampleStudents: StudentContact[] = [
  {
    name: "[Student name]",
    business: "[Business name]",
    email: "student@example.com",
    linkedin: "https://www.linkedin.com/",
    marketplaceSlug: "example-business",
  },
  {
    name: "[Student name]",
    business: "[Business name]",
    email: "student@example.com",
    linkedin: null,
    marketplaceSlug: null,
  },
];

// Picks which sample student (if any) appears on photo number `i`: in every group of six photos,
// the 3rd shows the first sample student and the 6th shows the second.
function sampleStudentFor(i: number): StudentContact | null {
  if (i % 6 === 2) return sampleStudents[0];
  if (i % 6 === 5) return sampleStudents[1];
  return null;
}

// Builds `count` placeholder photos for an album. To use a real photo, set `image` to
// something like { url: "/media/1.jpg", alt: "..." } with the file in /public.
function placeholderPhotos(albumId: string, count: number): Photo[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${albumId}-${i + 1}`,
    image: null,
    shape: shapes[i % shapes.length],
    caption: i === 1 ? "[Caption: who and what]" : null, // only the 2nd photo has a caption
    credit: i % 3 === 0 ? "[Photographer name]" : null, // every 3rd photo has a credit
    student: sampleStudentFor(i),
  }));
}

export const albums: Album[] = [
  {
    id: "student-marketplace",
    title: "[Student Marketplace]",
    category: "Marketplace",
    season: "[Season Year]",
    cover: null,
    photos: placeholderPhotos("student-marketplace", 24),
  },
  {
    id: "fall-incubator-kickoff",
    title: "[Fall Incubator kickoff]",
    category: "YEP 1.0",
    season: "[Season Year]",
    cover: null,
    photos: placeholderPhotos("fall-incubator-kickoff", 18),
  },
  {
    id: "summer-camp-week-1",
    title: "[Summer Camp week 1]",
    category: "Summer Camp",
    season: "[Season Year]",
    cover: null,
    photos: placeholderPhotos("summer-camp-week-1", 32),
  },
  {
    id: "pitch-workshop",
    title: "[Pitch workshop]",
    category: "Workshops",
    season: "[Season Year]",
    cover: null,
    photos: placeholderPhotos("pitch-workshop", 12),
  },
  {
    id: "demo-day",
    title: "[Demo day]",
    category: "YEP 2.0",
    season: "[Season Year]",
    cover: null,
    photos: placeholderPhotos("demo-day", 20),
  },
  {
    id: "founder-spotlights",
    title: "[Founder spotlights]",
    category: "Student Businesses",
    season: "[Season Year]",
    cover: null,
    photos: placeholderPhotos("founder-spotlights", 15),
  },
];
