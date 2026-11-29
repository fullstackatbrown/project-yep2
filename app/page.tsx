import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import UpcomingEvents from "./events/UpcomingEvents";
import { accentButton, primaryButton } from "./layout/shared/buttons";
import CountUp from "./layout/shared/CountUp";
import Reveal from "./layout/shared/Reveal";
import { getHomePage } from "./home/home-data";
import { splitStatValue } from "./home/home-mapping";
import WhoWeAre from "./home/WhoWeAre";
import brownLogo from "@/public/universities/brown.png";
import yaleLogo from "@/public/universities/yale.png";
import ucsdLogo from "@/public/universities/ucsd.png";
import unswLogo from "@/public/universities/unsw.png";
import stanfordLogo from "@/public/universities/stanford.png";

// YEP National chapters. To add one: put the file in public/universities/, import it above,
// and add an entry here. Set logo to null to show the name as text instead.
const universities: { name: string; logo: StaticImageData | null }[] = [
  { name: "Brown University", logo: brownLogo },
  { name: "Yale University", logo: yaleLogo },
  { name: "UC San Diego", logo: ucsdLogo },
  { name: "UNSW Sydney", logo: unswLogo },
  { name: "Stanford University", logo: stanfordLogo },
];

// Same content width + side padding as the Header, Footer and ContactForm.
const container = "mx-auto max-w-7xl px-4 md:px-12";

// Re-fetch from Cosmic at most once a minute, so edits in the dashboard (and the
// automatic drop of past events) show up quickly without hitting Cosmic on every visit.
export const revalidate = 60;

/*
 * Home page. Sections, top to bottom:
 *   1. Hero          heading and photo, with the Join Today button
 *   2. Who We Are    short intro, Learn More button and photo
 *   3. Events        upcoming events notice board (fetches its own Cosmic objects)
 *   4. Stats         three numbers counting up on the yellow gradient
 *   5. Programs      one card per program (YEP 1.0, YEP 2.0, Summer Camp)
 *   6. YEP National  university logos sliding by continuously
 *
 * Everything except the YEP National logos comes from the "home-page" object on
 * Cosmic (see home/home-data.ts, and app/home/README.md for the fields).
 * Anything left blank shows a placeholder.
 */
export default async function Home() {
  const home = await getHomePage();

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden bg-neutral-100">
        {home.heroImage ? (
          <>
            <Image
              src={home.heroImage.url}
              alt={home.heroImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* Darkens the bottom of the photo so the heading stays readable on any image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"
            />
          </>
        ) : (
          /* Soft yellow glow + faint dot grid: keeps the empty hero from reading as a grey box.
             Sits under the copy and ignores pointer events. */
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--color-yep-yellow-100),transparent_65%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-yep-navy)_1px,transparent_1px)] bg-size-[24px_24px] opacity-[0.04]" />
          </div>
        )}

        <div className={`relative z-10 w-full pb-12 md:pb-16 ${container}`}>
          <h1
            className={`max-w-2xl text-3xl font-light leading-tight md:text-5xl ${
              home.heroImage ? "text-white" : "text-yep-ink"
            }`}
          >
            {home.heading}
          </h1>
          <Link href="/applications" className={`mt-6 ${accentButton}`}>
            Join Today
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <WhoWeAre description={home.whoWeAreDescription} image={home.whoWeAreImage} />

      {/* Upcoming Events */}
      <UpcomingEvents />

      {/* Stats */}
      <section className="bg-linear-to-r from-white to-yep-yellow-300 py-12 md:py-16">
        <div className={`grid grid-cols-1 gap-10 text-center md:grid-cols-3 ${container}`}>
          {home.stats.map((stat) => {
            // "17+" and "$1000+" animate; a value with no digits is shown as typed
            const count = splitStatValue(stat.value);

            return (
              <div key={stat.id}>
                <p className="text-5xl text-yep-navy md:text-6xl">
                  {count.value === null ? (
                    stat.value
                  ) : (
                    <CountUp prefix={count.prefix} value={count.value} suffix={count.suffix} />
                  )}
                </p>
                <p className="mt-2 text-lg text-yep-ink md:text-xl">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="scroll-mt-28 py-12 md:py-16">
        <div className={container}>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {home.programs.map((program, index) => (
              <Reveal key={program.id} delay={index * 70}>
                <article>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100">
                    {program.image && (
                      <Image
                        src={program.image.url}
                        alt={program.image.alt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
                      />
                    )}
                  </div>

                  <h3 className="mt-6 text-xl font-bold uppercase tracking-tight text-yep-ink md:text-2xl">
                    {program.title}
                  </h3>

                  <p className="mt-3 max-w-xs text-base leading-snug text-yep-ink">
                    {program.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="/applications" className={primaryButton}>
              Our Programs
            </Link>
          </div>
        </div>
      </section>

      {/* YEP National: logos slide by continuously, like a conveyor belt */}
      <section
        aria-labelledby="yep-national-heading"
        className="group overflow-hidden bg-white bg-[radial-gradient(ellipse_at_center,var(--color-yep-yellow-300),transparent_70%)] py-12 md:py-16"
      >
        <h2 id="yep-national-heading" className="sr-only">
          YEP National chapters
        </h2>

        <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {/* Two identical copies of the logos sliding by -50% lands copy 2 exactly where copy 1 began
              A css animation can't be inifinite as it will jump back to the beginning,
              so the loop repeated on 2 copies. */}
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
            {[false, true].map((isCopy) => (
              <ul
                key={String(isCopy)}
                aria-hidden={isCopy || undefined}
                className="flex shrink-0 items-center"
              >
                {universities.map((uni) => (
                  // Spacing is padding (not gap) so both copies are exactly the same width.
                  <li key={uni.name} className="flex h-12 items-center px-8 md:h-16 md:px-14">
                    {uni.logo ? (
                      <Image
                        src={uni.logo}
                        alt={isCopy ? "" : uni.name}
                        sizes="240px"
                        // multiply blends white logo backgrounds into the yellow glow
                        className="h-full w-auto object-contain mix-blend-multiply"
                      />
                    ) : ( // if no logo, show the name as text instead
                      <span className="whitespace-nowrap text-xl font-semibold text-yep-navy md:text-2xl">
                        {uni.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          {/* TODO: confirm destination route */}
          <Link href="#" className={primaryButton}>
            YEP National
          </Link>
        </div>
      </section>
    </div>
  );
}
