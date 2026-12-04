import type { Metadata } from "next";
import Image from "next/image";
import { getAboutPage } from "./about-data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us | YEP!",
  description:
    "YEP! is a free entrepreneurship education program for high school students from under-resourced schools, hosted at universities globally.",
};

// Re-fetch from Cosmic at most once a minute, so edits in the dashboard show up quickly
// without hitting Cosmic on every visit.
export const revalidate = 60;

/*
 * About page. Sections, top to bottom:
 *   1. Hero          "About Us" pill, heading and intro, on top of the hero photo
 *   2. Missions      three yellow cards
 *   3. Photo strip   five photos sliding by continuously (same loop as YEP National on the home page)
 *   4. History       timeline
 *   5. Chapters      YEP National chapter cards
 *
 * Content comes from the "about-page" object on Cosmic (see about-data.ts, and
 * app/about/README.md for the fields). Anything left blank shows a placeholder.
 */

// Same content width + side padding as the Header, Footer and other pages.
const container = "mx-auto max-w-7xl px-4 md:px-12";
const sectionHeading = "text-center text-2xl font-bold tracking-tight md:text-3xl";

export default async function Page() {
  const about = await getAboutPage();

  return (
    <div>
      {/* Hero: text sits on the photo, like the home page hero */}
      <section
        aria-labelledby="about-heading"
        className="relative flex min-h-[60vh] items-end overflow-hidden bg-neutral-100 md:min-h-[65vh]"
      >
        {about.heroImage ? (
          <Image
            src={about.heroImage.url}
            alt={about.heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`${styles.photoPlaceholder} ${styles.heroPlaceholder} absolute inset-0`}
          />
        )}
        {/* Darkens the bottom of the photo so the white text stays readable on any image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"
        />

        <div className={`relative z-10 w-full pb-10 pt-24 md:pb-16 ${container}`}>
          <p className="mb-4 inline-block rounded-lg bg-yep-yellow px-4 py-1.5 text-xs uppercase text-yep-ink md:text-sm">
            About Us
          </p>
          <h1
            id="about-heading"
            className="max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl"
          >
            {about.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-snug text-white/90 md:text-lg">
            {about.intro}
          </p>
        </div>
      </section>

      {/* Missions */}
      <section aria-labelledby="missions-heading" className={`${container} py-12 md:py-16`}>
        <h2 id="missions-heading" className={sectionHeading}>
          Our Three Missions
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-10 md:gap-6 lg:gap-10">
          {about.missions.map((mission, i) => (
            <li
              key={`${i}-${mission}`}
              className={`${styles.missionCard} flex min-h-36 items-center justify-center rounded-3xl px-6 py-8 text-center text-base leading-snug md:min-h-44 md:text-lg`}
            >
              <p className="max-w-xs">{mission}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Photo strip: photos slide by continuously, like the YEP National logos on the home page */}
      <section aria-label="Photos from YEP" className="overflow-hidden bg-yep-navy py-6 md:py-10">
        <div className="mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Two identical copies sliding by -50% lands copy 2 exactly where copy 1 began,
              so the loop never jumps. */}
          <div className="flex w-max animate-marquee-slow motion-reduce:animate-none">
            {[false, true].map((isCopy) => (
              <ul
                key={String(isCopy)}
                aria-hidden={isCopy || undefined}
                className="flex shrink-0"
              >
                {about.carouselPhotos.map((tile) => (
                  // Spacing is padding (not gap) so both copies are exactly the same width.
                  <li key={tile.id} className="px-2 md:px-4">
                    <div className="relative aspect-8/5 w-64 overflow-hidden rounded-2xl sm:w-80 md:w-md md:rounded-3xl">
                      {tile.photo ? (
                        <Image
                          src={tile.photo.url}
                          alt={isCopy ? "" : tile.photo.alt}
                          fill
                          sizes="(min-width: 768px) 448px, (min-width: 640px) 320px, 256px"
                          className="object-cover"
                        />
                      ) : (
                        <div aria-hidden="true" className={`${styles.photoPlaceholder} absolute inset-0`} />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section aria-labelledby="history-heading" className={`${container} py-12 md:py-16`}>
        <h2 id="history-heading" className={sectionHeading}>
          History of YEP!
        </h2>

        <ol className="relative mt-8 grid gap-6 md:mt-14 md:grid-cols-4 md:gap-8">
          {/* Vertical line on mobile, horizontal on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1.75 top-0 w-0.75 bg-yep-yellow md:bottom-auto md:left-0 md:right-0 md:top-1.75 md:h-0.75 md:w-auto"
          />

          {about.history.map((item) => {
            const [firstWord, ...descriptionParts] = item.text.trim().split(/\s+/);
            const hasColon = firstWord.endsWith(":");
            const date = firstWord.replace(/:$/, "");
            const description = descriptionParts.join(" ").replace(/^:\s*/, "");

            return (
              <li key={item.id} className="group relative pl-9 md:pl-0 md:pt-9">
                <span aria-hidden="true" className="absolute left-0 top-0 size-4 rounded-full bg-yep-navy" />

                <div className="flex min-h-24 flex-col justify-center rounded-3xl bg-[linear-gradient(to_bottom,#fffce5,#fbea64)] px-5 py-6 transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-focus-within:-translate-y-1 group-focus-within:shadow-md">
                  <p
                    aria-label={item.text}
                    tabIndex={0}
                    className="text-center text-sm leading-snug outline-none md:text-base"
                  >
                    <span className="font-semibold">{date}</span>
                    {description && (
                      <span
                        className={`${hasColon ? "" : "ml-1"} hidden opacity-0 transition-opacity duration-200 group-hover:inline group-hover:opacity-100 group-focus-within:inline group-focus-within:opacity-100`}
                      >
                        {hasColon ? `: ${description}` : description}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* YEP National & chapters */}
      <section
        aria-labelledby="chapters-heading"
        className="bg-[linear-gradient(105deg,#ffffff_0%,#fff8c5_45%,#fbea64_100%)] py-12 md:py-16"
      >
        <div className={container}>
          <h2 id="chapters-heading" className={sectionHeading}>
            YEP! National & Our Chapters
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-snug md:text-lg">
            {about.chaptersDescription}
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:mt-12 md:gap-x-6 lg:grid-cols-5 lg:gap-x-8">
            {about.chapters.map((chapter) => (
              <li key={chapter.id} className="text-center">
                <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-white shadow-[0_4px_3px_rgba(0,0,0,0.15)]">
                  {chapter.photo ? (
                    <Image
                      src={chapter.photo.url}
                      alt={chapter.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#fafafa] bg-[conic-gradient(#eaeaea_25%,transparent_0_50%,#eaeaea_0_75%,transparent_0)] bg-size-[32px_32px]"
                    />
                  )}
                </div>

                <h3 className="mt-3 text-sm font-bold md:mt-4 md:text-base">{chapter.name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
