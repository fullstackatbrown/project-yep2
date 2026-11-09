import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TeamDirectory, { type Member } from "./TeamDirectory";

export const metadata: Metadata = { title: "Meet the Team | YEP!" };

// Same content width + side padding as the Header, Footer and other pages.
const container = "mx-auto max-w-7xl px-4 md:px-12";
const sectionHeading = "text-2xl font-semibold leading-tight tracking-tight text-[#1b2a6b] md:text-3xl";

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
    // bg-white keeps the page white even if the visitor's OS is in dark mode.
    // Font is Inter, inherited from the root layout.
    <div className="bg-white">
      {/* Hero: title + group photo */}
      <section aria-labelledby="team-heading" className="pb-16 pt-12 text-center md:pb-24 md:pt-16">
        <div className={container}>
          <p className="text-sm font-semibold leading-none tracking-[0.08em] text-[#1b2a6b] md:text-base">
            Our Team
          </p>
          <h1
            id="team-heading"
            className="mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-[#1b2a6b] md:mt-4 md:text-5xl"
          >
            Meet the Students Behind YEP
          </h1>

          <figure className="mt-10 md:mt-14">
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
            <figcaption className="mt-4 text-sm text-[#3a3a44] md:mt-5 md:text-base">
              {groupPhoto.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="leadership-heading" className="bg-yep-cream py-16 md:py-24">
        <div className={container}>
          <h2 id="leadership-heading" className={sectionHeading}>
            Leadership
          </h2>

          <ul className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-2 lg:gap-8">
            {leaders.map((leader, i) => (
              <li
                key={`${leader.name}-${i}`}
                className="flex flex-col gap-5 rounded-2xl bg-[#fff4c2] p-6 sm:flex-row sm:items-center sm:gap-6 xl:px-8"
              >
                <div className="relative aspect-[184/161] w-28 shrink-0 overflow-hidden rounded-[22px] border-[3px] border-yep-dark-yellow xl:w-32">
                  {leader.photo ? (
                    <Image src={leader.photo} alt={leader.name} fill sizes="128px" className="object-cover" />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#c1c1c1] bg-[conic-gradient(#bebebe_25%,transparent_0_50%,#bebebe_0_75%,transparent_0)] bg-size-[18px_18px]"
                    />
                  )}
                </div>

                <div className="text-black">
                  <h3 className="text-lg font-bold leading-tight md:text-xl">{leader.name}</h3>
                  <p className="mt-1 text-base leading-tight text-[#3a3a44] md:text-lg">{leader.role}</p>
                  <p className="mt-3 text-sm leading-relaxed md:text-base">{leader.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Teams: filter pills + member grid */}
      <section aria-labelledby="teams-heading" className="pt-16 md:pt-24">
        <div className={container}>
          <h2 id="teams-heading" className={sectionHeading}>
            Our six teams
          </h2>
          <TeamDirectory teams={TEAMS} members={members} />
        </div>
      </section>

      {/* Recruiting call to action */}
      <section aria-labelledby="join-heading" className="pb-16 pt-20 md:pb-24 md:pt-28">
        <div className={container}>
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-yep-dark-yellow px-6 py-8 md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
            <div>
              <h2 id="join-heading" className={sectionHeading}>
                Want to join the team?
              </h2>
              <p className="mt-2 text-sm text-[#23232b] md:text-base">
                We recruit Brown students every semester. No startup experience needed.
              </p>
            </div>
            <Link
              href={TEAM_APPLICATION_HREF}
              className="shrink-0 rounded-[10px] bg-[#1b2a6b] px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition hover:-translate-y-0.5 hover:bg-[#13205a] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b2a6b]"
            >
              Apply to the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
