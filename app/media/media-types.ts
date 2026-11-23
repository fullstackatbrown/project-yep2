// Shapes of the data the media page displays. Whatever the data source is (Cosmic, or the
// placeholders in media-placeholders.ts), it is converted into these types so the components never change.
// A `null` field means "not provided" and the UI simply leaves that piece out.

export type MediaImage = {
  url: string;
  // Describe what's in the photo for screen readers, e.g. "Two students selling candles at a booth"
  alt: string;
};

// Contact info shown in the pop-out card when someone clicks a photo's "Student business" badge.
export type StudentContact = {
  name: string;
  business: string;
  email: string | null;
  linkedin: string | null;
  // The business's Cosmic slug, used to link to it on the marketplace page.
  marketplaceSlug: string | null;
};

export type Photo = {
  id: string;
  // null shows a gray placeholder box instead
  image: MediaImage | null;
  // Controls the tile height in the masonry grid
  shape: "tall" | "square" | "wide";
  // Shown in a navy bar along the bottom of the tile
  caption: string | null;
  // Photographer name, shown in the enlarged view
  credit: string | null;
  // Set when the photo shows a student's business; adds the "Student business" badge
  student: StudentContact | null;
};

// Page-level content outside the albums: the hero photo, featured video and Instagram link.
export type MediaPageContent = {
  // null shows the "Image" placeholder box
  heroImage: MediaImage | null;
  video: {
    // A YouTube/Vimeo embed link, e.g. "https://www.youtube.com/embed/<id>"; null shows "Video coming soon"
    embedUrl: string | null;
    title: string;
    description: string;
  };
  instagramUrl: string;
};

export type Album = {
  id: string;
  title: string;
  // Should match one of `categories` in media-placeholders.ts so the filter buttons find it
  category: string;
  // e.g. "Fall 2026"; every distinct season becomes an option in the Year dropdown
  season: string;
  cover: MediaImage | null;
  photos: Photo[];
};
