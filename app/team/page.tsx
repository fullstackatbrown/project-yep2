import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fredoka, Nunito_Sans } from "next/font/google";
import TeamDirectory, { type Member } from "./TeamDirectory";

export const metadata: Metadata = { title: "Meet the Team | YEP!" };

// The Team page design pairs the site font (Inter) with Fredoka for the rounded headings
// and Nunito Sans for small UI text. They're exposed as CSS variables on the page wrapper,
// so this file and TeamDirectory.tsx can both use them via font-(family-name:--font-…).
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const nunitoSans = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito-sans" });

// Same content width + side padding as the Header, Footer and other pages.
const container = "mx-auto max-w-7xl px-4 md:px-12";
const sectionHeading =
  "font-(family-name:--font-fredoka) text-3xl font-semibold leading-tight text-[#1b2a6b] md:text-[40px]";

// ---- Page content: edit these to update the page -------------------------------------

const groupPhoto = {
  src: "", // e.g. "/team/group-2025.jpg" from /public
  alt: "The YEP student team",
  caption: "Group Photo of our YEP Team, <Insert Date Here>",
};

const leaders = [
  {
    name: "Name",
    role: "Co-President",
    bio: "Nice to meet ya’ll! I’m the Co-President of YEP",
    photo: "",
  },
  {
    name: "Name",
    role: "Co-President",
    bio: "Nice to meet ya’ll! I’m the Co-President of YEP",
    photo: "",
  },
];

// The filter pills, in order. Each member's `team` must match one of these exactly.
const TEAMS = ["[Team 1]", "[Team 2]", "[Team 3]", "[Team 4]", "[Team 5]", "[Team 6]"];

const members: Member[] = [
  { name: "[Name]", role: "[Team 1] Director", team: "[Team 1]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 1] Director", team: "[Team 1]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 2] Director", team: "[Team 2]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 2] Director", team: "[Team 2]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 3] Director", team: "[Team 3]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 3] Director", team: "[Team 3]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 4] Director", team: "[Team 4]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 4] Director", team: "[Team 4]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 5] Director", team: "[Team 5]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 5] Director", team: "[Team 5]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 6] Director", team: "[Team 6]", classYear: "[YY]", photo: "" },
  { name: "[Name]", role: "[Team 6] Director", team: "[Team 6]", classYear: "[YY]", photo: "" },
];

// TODO: confirm where Brown students apply to join the team.
const TEAM_APPLICATION_HREF = "/applications";

// ---------------------------------------------------------------------------------------

export default function Page() {
  return (
    // bg-white keeps the page white even if the visitor's OS is in dark mode
    <div className={`${fredoka.variable} ${nunitoSans.variable} bg-white`}>
      {/* Hero: title + group photo */}
      <section aria-labelledby="team-heading" className="pb-12 pt-7 text-center md:pb-16">
        <div className={container}>
          <p className="font-(family-name:--font-nunito-sans) text-lg font-bold leading-none tracking-[0.08em] text-[#1b2a6b] md:text-[22px]">
            Our Team
          </p>
          <h1
            id="team-heading"
            className="mt-4 text-4xl font-semibold leading-[1.1] text-[#1b2a6b] md:mt-6 md:text-6xl lg:text-[70px]"
          >
            Meet the Students Behind YEP
          </h1>

          <figure className="mt-8 md:mt-[38px]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl sm:aspect-[1255/347]">
              {groupPhoto.src ? (
                <Image
                  src={groupPhoto.src}
                  alt={groupPhoto.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1184px, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#e0e0e0] bg-[conic-gradient(#dcdcdc_25%,transparent_0_50%,#dcdcdc_0_75%,transparent_0)] bg-size-[156px_156px]"
                />
              )}
            </div>
            <figcaption className="mt-8 text-base text-[#3a3a44] md:mt-[46px] md:text-[19px]">
              {groupPhoto.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="leadership-heading" className="bg-yep-cream pb-16 pt-14 md:pb-[137px] md:pt-[99px]">
        <div className={container}>
          <h2 id="leadership-heading" className={sectionHeading}>
            Leadership
          </h2>

          <ul className="mt-10 grid gap-8 md:mt-20 lg:grid-cols-2 lg:gap-[59px]">
            {leaders.map((leader, i) => (
              <li
                key={`${leader.name}-${i}`}
                className="flex flex-col gap-5 rounded-[20px] bg-[#fff4c2] p-6 sm:flex-row sm:items-center sm:gap-7 xl:gap-[38px] xl:pl-[42px] xl:pr-8"
              >
                <div className="relative aspect-[184/161] w-36 shrink-0 overflow-hidden rounded-[28px] border-4 border-yep-dark-yellow xl:w-[184px]">
                  {leader.photo ? (
                    <Image src={leader.photo} alt={leader.name} fill sizes="184px" className="object-cover" />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#c1c1c1] bg-[conic-gradient(#bebebe_25%,transparent_0_50%,#bebebe_0_75%,transparent_0)] bg-size-[23px_23px]"
                    />
                  )}
                </div>

                <div className="text-black xl:pt-[7px]">
                  <h3 className="text-2xl font-bold leading-tight xl:text-[27px]">{leader.name}</h3>
                  <p className="mt-2 text-xl leading-tight xl:mt-3 xl:text-[25px]">{leader.role}</p>
                  <p className="mt-3 text-base leading-normal xl:mt-[15px] xl:text-[21px] xl:leading-[30px]">{leader.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Teams: filter pills + member grid */}
      <section aria-labelledby="teams-heading" className="pt-8 md:pt-[31px]">
        <div className={container}>
          <h2 id="teams-heading" className={sectionHeading}>
            Our six teams
          </h2>
          <TeamDirectory teams={TEAMS} members={members} />
        </div>
      </section>

      {/* Recruiting call to action */}
      <section aria-labelledby="join-heading" className="pb-12 pt-20 md:pt-[139px]">
        <div className={container}>
          <div className="flex flex-col items-start gap-6 rounded-3xl bg-yep-dark-yellow px-6 py-10 md:flex-row md:items-center md:justify-between md:px-[72px] md:py-16">
            <div>
              <h2 id="join-heading" className={sectionHeading}>
                Want to join the team?
              </h2>
              <p className="mt-2 font-(family-name:--font-nunito-sans) text-base text-[#23232b] md:text-lg">
                We recruit Brown students every semester. No startup experience needed.
              </p>
            </div>
            <Link
              href={TEAM_APPLICATION_HREF}
              className="shrink-0 rounded-[10px] bg-[#1b2a6b] px-7 py-[13px] font-(family-name:--font-nunito-sans) text-[15px] font-bold uppercase tracking-[0.06em] text-white transition hover:-translate-y-0.5 hover:bg-[#13205a] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b2a6b]"
            >
              Apply to the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
