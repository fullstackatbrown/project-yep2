import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us | YEP!",
  description:
    "YEP! is a free entrepreneurship education program for high school students from under-resourced schools, hosted at universities globally.",
};

const heroImage = "";
const communityPhotos = [
  { src: "", alt: "Students collaborating in a YEP workshop" },
  { src: "", alt: "Young entrepreneurs sharing their business ideas" },
  { src: "", alt: "YEP students and mentors learning together" },
];

const missions = [
  "Develop capable entrepreneurs who will grow the resources and wealth of their respective communities.",
  "Grow its participants’, aka you guys! Confidence.",
  "Improve the relationship between universities and their local community.",
];

const container = "mx-auto max-w-7xl px-4 md:px-12";

const historyItems = [
  { id: 1, text: "Description"},
  { id: 2, text: "Description"},
  { id: 3, text: "Description"},
  { id: 4, text: "Description"},
];

const chapters = [
  { id: 1, name: "Chapter name", src: "" },
  { id: 2, name: "Chapter name", src: "" },
  { id: 3, name: "Chapter name", src: "" },
  { id: 4, name: "Chapter name", src: "" },
  { id: 5, name: "Chapter name", src: "" },
];

export default function Page() {
  return (
    <div>
      <section aria-labelledby="about-heading" className="pt-10 md:pt-20">
        <div className={`${container} pb-8 md:pb-12`}>
          <p className="mb-6 inline-block rounded-xl bg-yep-yellow px-6 py-2 text-sm uppercase md:text-xl">
            About Us
          </p>
          <h1
            id="about-heading"
            className="max-w-5xl text-4xl font-bold leading-[1.15] tracking-tight md:text-5xl lg:text-6xl"
          >
            Entrepreneurship education, open to every student.
          </h1>
          <p className="mt-5 max-w-6xl text-lg leading-snug md:text-2xl lg:text-3xl">
            YEP! is a free entrepreneurship education program for high school
            students from under-resourced schools, hosted at universities
            globally.
          </p>
        </div>

        <div className="relative min-h-60 overflow-hidden rounded-t-[2rem] md:aspect-[23/10] md:rounded-t-[4rem]">
          {heroImage ? (
            <Image
              src={heroImage}
              alt="High school students taking part in the Young Entrepreneurs Program"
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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-black/20"
          />
        </div>
      </section>

      <section
        aria-labelledby="missions-heading"
        className={`${container} py-12 md:py-24`}
      >
        <h2
          id="missions-heading"
          className="text-center text-3xl font-bold tracking-tight md:text-5xl"
        >
          Our Three Missions
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3 md:mt-14 lg:gap-16">
          {missions.map((mission) => (
            <li
              key={mission}
              className={`${styles.missionCard} flex min-h-44 items-center justify-center rounded-[2.5rem] px-7 py-10 text-center text-lg leading-snug md:min-h-60 md:text-xl lg:text-2xl`}
            >
              <p className="max-w-xs">{mission}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="overflow-hidden bg-yep-navy py-6 md:py-14">
        <div className="flex justify-center gap-5 md:gap-11">
          {communityPhotos.map((photo) => (
            <div
              key={photo.alt}
              className="relative aspect-[8/5] w-[70%] shrink-0 overflow-hidden rounded-3xl md:w-[37.5%]"
            >
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 38vw, 70vw"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className={`${styles.photoPlaceholder} absolute inset-0`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

    <section aria-labelledby="history-heading" className={`${container} py-16 md:py-24`}>
      <h2 id="history-heading" className="text-center text-3xl font-bold tracking-tight md:text-5xl">
        History of YEP!
      </h2>

      <ol className="relative mt-12 grid gap-8 md:mt-24 md:grid-cols-4 md:gap-10">
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[9px] top-0 w-[3px] bg-yep-yellow md:bottom-auto md:left-0 md:right-0 md:top-[9px] md:h-[3px] md:w-auto"/>

        {historyItems.map((item) => (
          <li key={item.id} className="relative pl-10 md:pl-0 md:pt-10">
            <span aria-hidden="true" className="absolute left-0 top-0 size-5 rounded-full bg-yep-navy"/>

            <div className="flex min-h-28 flex-col justify-center rounded-[2rem] bg-[linear-gradient(to_bottom,#fffce5,#fbea64)] px-6 py-7">
              <p className="mt-1 text-sm leading-snug md:text-base">
                {item.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section aria-labelledby="chapters-heading" className="bg-[linear-gradient(105deg,#ffffff_0%,#fff8c5_45%,#fbea64_100%)] py-14 md:py-20">
      <div className={container}>
        <h2 id="chapters-heading" className="text-center text-3xl font-bold tracking-tight md:text-5xl">
          YEP! National & Our Chapters
        </h2>

        <p className="mx-auto mt-5 max-w-6xl text-center text-lg leading-snug md:text-2xl">
          Description
        </p>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:mt-16 lg:grid-cols-5 lg:gap-x-12">
          {chapters.map((chapter) => (
            <li key={chapter.id} className="text-center">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-[0_5px_3px_rgba(0,0,0,0.2)]">
                {chapter.src ? (
                  <Image
                    src={chapter.src}
                    alt={`${chapter.name} chapter`}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 bg-[#fafafa] bg-[conic-gradient(#eaeaea_25%,transparent_0_50%,#eaeaea_0_75%,transparent_0)] bg-size-[32px_32px]"/>
                )}
              </div>

              <h3 className="mt-5 text-base font-bold md:text-lg">
                {chapter.name}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
    </div>
  );
}
