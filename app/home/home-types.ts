// What the home page renders. home-mapping.ts converts Cosmic's response into these.

export type HomeImage = {
  url: string;
  alt: string;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
};

/** A program card. A null image shows the empty grey box. */
export type Program = {
  id: string;
  title: string;
  description: string;
  image: HomeImage | null;
};

export type HomePageContent = {
  heading: string;
  heroImage: HomeImage | null;
  whoWeAreDescription: string;
  whoWeAreImage: HomeImage | null;
  stats: Stat[];
  programs: Program[];
};
