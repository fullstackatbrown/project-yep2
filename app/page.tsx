import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import UpcomingEvents from "./events/UpcomingEvents";
import { accentButton, primaryButton } from "./layout/shared/buttons";
import CountUp from "./layout/shared/CountUp";
import Reveal from "./layout/shared/Reveal";
import SectionHeading from "./layout/shared/SectionHeading";
import brownLogo from "@/public/universities/brown.png";
import yaleLogo from "@/public/universities/yale.png";
import ucsdLogo from "@/public/universities/ucsd.png";
import unswLogo from "@/public/universities/unsw.png";
import stanfordLogo from "@/public/universities/stanford.png";

const programs = [
  {
    title: "YEP 1.0",
    description:
      "A 5–7 week after-school program where high schoolers learn the entrepreneurial process and build and pitch their own business ideas.",
    image: "", // e.g. "/programs/yep-1.jpg" from /public
  },
  {
    title: "YEP 2.0",
    description:
      "For YEP 1.0 alumni: take your venture to the next level with continued mentorship from Brown students.",
    image: "",
  },
  {
    title: "Summer Camp",
    description: "description description description description",
    image: "",
  },
];

// Stats split into prefix/value/suffix so CountUp can animate the number and leave
// the currency sign and "k+" as text.
const stats = [
  { prefix: "", value: 17, suffix: "+", label: "high schools in partnership" },
  { prefix: "", value: 115, suffix: "+", label: "high school entrepreneurs each year" },
  { prefix: "$", value: 1, suffix: "k+", label: "grants invested in students' businesses" },
];

// YEP National chapters. To add one: put the file in public/universities/, import it above,
// and add an entry here. Set logo to null to show the name as text instead.
const universities: { name: string; logo: StaticImageData | null }[] = [
  { name: "Brown University", logo: brownLogo },
  { name: "Yale University", logo: yaleLogo },
  { name: "UC San Diego", logo: ucsdLogo },
  { name: "UNSW Sydney", logo: unswLogo },
  { name: "Stanford University", logo: stanfordLogo },
];

const heroImage = ""; // e.g. "/hero.jpg" from /public

// Same content width + side padding as the Header, Footer and ContactForm.
const container = "mx-auto max-w-7xl px-4 md:px-12";

// Re-fetch from Cosmic at most once a minute, so edits in the dashboard (and the
// automatic drop of past events) show up quickly without hitting Cosmic on every visit.
export const revalidate = 60;

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden bg-neutral-100">
        {heroImage && (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        {/* Soft yellow glow + faint dot grid: keeps the empty hero from reading as a grey box.
            Sits under the copy and ignores pointer events. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--color-yep-yellow-100),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-yep-navy)_1px,transparent_1px)] bg-size-[24px_24px] opacity-[0.04]" />
        </div>

        <div className={`relative z-10 w-full pb-12 md:pb-16 ${container}`}>
          <h1 className="max-w-2xl text-3xl font-light leading-tight text-yep-ink md:text-5xl">
            Support the next generation of entrepreneurs.
          </h1>
          <Link href="/applications" className={`mt-6 ${accentButton}`}>
            Join Today
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-12 md:py-16">
        <div className={`flex flex-col gap-8 md:flex-row md:items-start md:gap-12 ${container}`}>
          <div className="flex shrink-0 flex-col items-start gap-3 md:basis-1/5 md:items-center">
            <SectionHeading title="Who We Are" />
            <Link href="/about" className={accentButton}>
              Learn More
            </Link>
          </div>
          <Reveal className="md:basis-4/5">
            <p className="text-2xl font-bold leading-tight text-yep-ink md:text-4xl">
              Lorem ipsum <span className="text-yep-navy">dolor sit amet</span>{" "}
              consectetur adipiscing elit atque. Voluptas corrupti fuga eiusmod
              nostrud <span className="text-yep-yellow">eiusmod</span> id cillum
              qui deserunt fugiat occaecat assumenda.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Upcoming Events */}
      <UpcomingEvents />

      {/* Stats */}
      <section className="bg-linear-to-r from-white to-yep-yellow-300 py-12 md:py-16">
        <div className={`grid grid-cols-1 gap-10 text-center md:grid-cols-3 ${container}`}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-5xl text-yep-navy md:text-6xl">
                <CountUp prefix={stat.prefix} value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-lg text-yep-ink md:text-xl">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="scroll-mt-28 py-12 md:py-16">
        <div className={container}>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {programs.map((program) => (
              <article key={program.title}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100">
                  {program.image && (
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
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
