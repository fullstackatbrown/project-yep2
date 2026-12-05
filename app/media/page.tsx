import type { Metadata } from "next";
import Link from "next/link";
import { accentButton, outlineButton, primaryButton } from "../layout/shared/buttons";
import GalleryContent from "./GalleryContent";
import { getAlbums, getMediaPage } from "./media-data";
import { categories } from "./media-placeholders";

export const metadata: Metadata = { title: "Media / Gallery | YEP!" };

// Re-fetch from Cosmic at most once a minute, so edits in the dashboard show up quickly
// without hitting Cosmic on every visit.
export const revalidate = 60;

/*
 * Media & Gallery page. Sections, top to bottom:
 *   1. Hero            heading, buttons, and the featured YouTube video
 *   2. Albums + "Now viewing" photo grid    -> GalleryContent.tsx (the interactive part)
 *   3. Call to action  Join Today / Follow on Instagram
 *
 * All content comes from Cosmic (see media-data.ts, and app/media/README.md for the fields):
 *   - "media-page" object:   hero video, Instagram link
 *   - "media-albums" objects: the albums and their photos
 * Anything not filled in on Cosmic falls back to a placeholder.
 */

// Same content width + side padding as the Header, Footer and home page.
const container = "mx-auto max-w-7xl px-4 md:px-12";

export default async function Page() {
  // Both requests run at the same time
  const [albums, mediaPage] = await Promise.all([getAlbums(), getMediaPage()]);
  const { video, instagramUrl } = mediaPage;

  return (
    <div className="bg-white text-yep-ink">
      {/* 1. Hero */}
      <section aria-labelledby="media-heading" className="py-10 md:py-24">
        <div className={`grid items-center gap-10 md:grid-cols-[3fr_2fr] md:gap-16 ${container}`}>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-yep-navy">Media &amp; Gallery</p>
            <h1 id="media-heading" className="mt-3 text-4xl font-bold tracking-tight text-yep-navy md:text-6xl">
              See YEP in action.
            </h1>
            <p className="mt-4 max-w-sm leading-relaxed">
              Photos and videos from our programs, workshops, marketplaces, and the businesses our students build.
            </p>
            {/* Stacked full-width buttons on phones, side by side from `sm` up */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="#albums" className={`${accentButton} text-center`}>
                Browse Albums
              </Link>
              {/* Opens the video on YouTube; hidden when there's no YouTube video to link to */}
              {video.watchUrl && (
                <a href={video.watchUrl} target="_blank" rel="noopener noreferrer" className={`${outlineButton} text-center`}>
                  Watch the Recap
                </a>
              )}
            </div>
          </div>

          {/* Featured video (16:9) */}
          <div className="mx-auto w-full max-w-md md:max-w-none">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-200 shadow-xl">
              {video.embedUrl ? (
                <iframe
                  src={video.embedUrl}
                  title="YEP program recap video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
                  Video coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Albums + photo grid */}
      <GalleryContent albums={albums} categories={categories} />

      {/* 3. Call to action */}
      <section aria-labelledby="media-cta-heading" className="py-12 md:py-24">
        <div className={container}>
          <div className="flex flex-col gap-6 rounded-3xl bg-yep-dark-yellow px-5 py-8 sm:px-6 sm:py-10 md:flex-row md:items-center md:justify-between md:px-12">
            <div>
              <h2 id="media-cta-heading" className="text-2xl font-bold tracking-tight text-yep-navy md:text-4xl">
                Want to be in the next album?
              </h2>
              <p className="mt-2">Apply to a YEP program and start building your business with us.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/applications" className={`${primaryButton} text-center`}>
                Join Today
              </Link>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={`${outlineButton} text-center`}>
                Follow on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
