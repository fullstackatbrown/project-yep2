import type { Metadata } from "next";
import Image from "next/image";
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
 *   1. Hero            heading, buttons, and a photo (heroImage)
 *   2. Featured video  (featuredVideo)
 *   3. Albums + "Now viewing" photo grid    -> GalleryContent.tsx (the interactive part)
 *   4. Call to action  Join Today / Follow on Instagram
 *
 * All content comes from Cosmic (see media-data.ts, and app/media/README.md for the fields):
 *   - "media-page" object:   hero photo, featured video, Instagram link
 *   - "media-albums" objects: the albums and their photos
 * Anything not filled in on Cosmic falls back to a placeholder.
 */

// Same content width + side padding as the Header, Footer and home page.
const container = "mx-auto max-w-7xl px-4 md:px-12";

export default async function Page() {
  // Both requests run at the same time
  const [albums, mediaPage] = await Promise.all([getAlbums(), getMediaPage()]);
  const { heroImage, video, instagramUrl } = mediaPage;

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
              <Link href="#featured-video" className={`${outlineButton} text-center`}>
                Watch the Recap
              </Link>
            </div>
          </div>

          {/* Slightly tilted photo (rotate-1) with the round "YEP!" sticker pinned to its bottom-left corner.
              The tilt is turned off for people who reduce motion in their OS settings. */}
          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="relative aspect-21/20 w-full rotate-1 overflow-hidden rounded-xl bg-neutral-200 shadow-xl motion-reduce:rotate-0">
              {heroImage ? (
                <Image src={heroImage.url} alt={heroImage.alt} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
                  Image
                </span>
              )}
            </div>
            {/* Decorative, so hidden from screen readers; hidden on phones where it would crowd the photo */}
            <span
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 hidden h-20 w-20 -rotate-12 items-center justify-center rounded-full border-2 border-yep-navy bg-yep-dark-yellow text-xl font-black text-yep-navy md:flex"
            >
              YEP!
            </span>
          </div>
        </div>
      </section>

      {/* 2. Featured video. id="featured-video" is the target of the hero's "Watch the Recap" button */}
      <section id="featured-video" aria-labelledby="featured-video-heading" className="scroll-mt-24 bg-yep-cream py-14 md:py-20">
        <div className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${container}`}>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-200">
            {video.embedUrl ? (
              <iframe
                src={video.embedUrl}
                title={video.title}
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
          <div>
            <p className="text-lg">Featured Video</p>
            <h2 id="featured-video-heading" className="mt-3 text-2xl md:text-3xl">
              {video.title}
            </h2>
            <p className="mt-6 max-w-prose leading-relaxed">{video.description}</p>
          </div>
        </div>
      </section>

      {/* 3. Albums + photo grid */}
      <GalleryContent albums={albums} categories={categories} />

      {/* 4. Call to action */}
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
