import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TeamDirectory from "./TeamDirectory";
import { getTeamDescriptions, getTeamPage, getTeamRoster } from "./team-data";

export const metadata: Metadata = { title: "Meet the Team | YEP!" };

// Re-fetch from Cosmic at most once a minute, so edits in the dashboard show up quickly
// without hitting Cosmic on every visit.
export const revalidate = 60;

/*
 * Team page. Sections, top to bottom:
 *   1. Hero           title + group photo
 *   2. Leadership     the leaders' cards (hidden if there are none)
 *   3. Our teams      filter pills + member grid -> TeamDirectory.tsx (the interactive part)
 *   4. Call to action "Want to join the team?"
 *
 * Content comes from Cosmic (see team-data.ts, and app/team/README.md for the fields):
 *   - "team-members" objects: everyone on the page; a "leadership" switch puts them in section 2
 *   - "team-page" object:     the group photo and its caption
 * Until anything is published on Cosmic, the page shows placeholders.
 */

// Same content width + side padding as the Header, Footer and other pages.
const container = "mx-auto max-w-7xl px-4 md:px-12";
const sectionHeading = "text-2xl font-semibold leading-tight tracking-tight text-[#1b2a6b] md:text-3xl";

// TODO: confirm where Brown students apply to join the team.
const TEAM_APPLICATION_HREF = "/applications";

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

/** "Our six teams", "Our one team", or just "Our team" when no member has a team yet. */
function teamsHeading(count: number): string {
  if (count === 0) return "Our team";
  return `Our ${NUMBER_WORDS[count] ?? count} ${count === 1 ? "team" : "teams"}`;
}

export default async function Page() {
  // All page content requests run at the same time.
  const [{ leaders, members, teams }, { groupPhoto, groupPhotoCaption }, teamDescriptions] = await Promise.all([
    getTeamRoster(),
    getTeamPage(),
    getTeamDescriptions(),
  ]);

  return (
    // bg-white keeps the page white even if the visitor's OS is in dark mode.
    // Font is Inter, inherited from the root layout.
    <div className="bg-white">
      {/* Hero: title + group photo */}
      <section aria-labelledby="team-heading" className="pb-12 pt-10 text-center sm:pb-16 sm:pt-12 md:pb-24 md:pt-16">
        <div className={container}>
          <p className="text-sm font-semibold leading-none tracking-[0.08em] text-[#1b2a6b] md:text-base">
            Our Team
          </p>
          <h1
            id="team-heading"
            className="mt-3 text-balance text-[28px] font-semibold leading-[1.15] tracking-tight text-[#1b2a6b] sm:text-4xl md:mt-4 md:text-5xl"
          >
            Meet the Students Behind YEP
          </h1>

          <figure className="mt-8 sm:mt-10 md:mt-14">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl sm:aspect-[2/1] sm:rounded-2xl lg:aspect-[1255/347]">
              {groupPhoto ? (
                <Image
                  src={groupPhoto.url}
                  alt={groupPhoto.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1184px, calc(100vw - 32px)"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#e0e0e0] bg-[conic-gradient(#dcdcdc_25%,transparent_0_50%,#dcdcdc_0_75%,transparent_0)] bg-size-[78px_78px] md:bg-size-[156px_156px]"
                />
              )}
            </div>
            <figcaption className="mt-3 text-pretty text-[13px] text-[#3a3a44] sm:mt-4 sm:text-sm md:mt-5 md:text-base">
              {groupPhotoCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Leadership */}
      {leaders.length > 0 && (
        <section aria-labelledby="leadership-heading" className="bg-yep-cream py-12 sm:py-16 md:py-24">
          <div className={container}>
            <h2 id="leadership-heading" className={sectionHeading}>
              Leadership
            </h2>

            <ul className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:mt-10 lg:grid-cols-2 lg:gap-8">
              {leaders.map((leader) => (
                <li
                  key={leader.id}
                  className="flex items-center gap-4 rounded-2xl bg-[#fff4c2] p-4 sm:gap-6 sm:p-6 xl:px-8"
                >
                  <div className="relative aspect-[184/161] w-24 shrink-0 overflow-hidden rounded-[18px] border-[3px] border-yep-dark-yellow sm:w-28 sm:rounded-[22px] xl:w-32">
                    {leader.photo ? (
                      <Image src={leader.photo.url} alt={leader.photo.alt} fill sizes="128px" className="object-cover" />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#c1c1c1] bg-[conic-gradient(#bebebe_25%,transparent_0_50%,#bebebe_0_75%,transparent_0)] bg-size-[18px_18px]"
                      />
                    )}
                  </div>

                  <div className="min-w-0 text-black">
                    <h3 className="text-lg font-bold leading-tight md:text-xl">{leader.name}</h3>
                    {leader.role && (
                      <p className="mt-1 text-sm leading-tight text-[#3a3a44] sm:text-base md:text-lg">{leader.role}</p>
                    )}
                    {leader.bio && <p className="mt-2 text-sm leading-relaxed sm:mt-3 md:text-base">{leader.bio}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Teams: filter pills + member grid */}
      <section aria-labelledby="teams-heading" className="pt-12 sm:pt-16 md:pt-24">
        <div className={container}>
          <TeamDirectory
            teams={teams}
            members={members}
            heading={teamsHeading(teams.length)}
            teamDescriptions={teamDescriptions}
          />
        </div>
      </section>

      {/* Recruiting call to action */}
      <section aria-labelledby="join-heading" className="pb-12 pt-16 sm:pb-16 sm:pt-20 md:pb-24 md:pt-28">
        <div className={container}>
          <div className="flex flex-col items-start gap-5 rounded-2xl bg-yep-dark-yellow px-5 py-7 sm:gap-6 sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10 lg:px-12 lg:py-12">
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
              className="w-full shrink-0 rounded-[10px] text-center sm:w-auto bg-[#1b2a6b] px-5 py-3 text-[13px] sm:py-2.5 font-bold uppercase tracking-[0.06em] text-white transition hover:-translate-y-0.5 hover:bg-[#13205a] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b2a6b]"
            >
              Apply to the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
