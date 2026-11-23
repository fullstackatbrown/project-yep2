// What the About page renders. about-mapping.ts converts Cosmic's response into these.

export type AboutImage = {
  url: string;
  alt: string;
};

/** A tile in the scrolling photo strip. A null photo shows the checkerboard placeholder. */
export type CarouselPhoto = {
  id: string;
  photo: AboutImage | null;
};

export type HistoryItem = {
  id: string;
  text: string;
};

export type Chapter = {
  id: string;
  name: string;
  photo: AboutImage | null;
};

export type AboutPageContent = {
  heroImage: AboutImage | null;
  heading: string;
  intro: string;
  missions: string[];
  carouselPhotos: CarouselPhoto[]; // always exactly CAROUSEL_SIZE tiles
  history: HistoryItem[];
  chaptersDescription: string;
  chapters: Chapter[];
};
