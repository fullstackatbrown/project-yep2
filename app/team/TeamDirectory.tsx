"use client";

import Image from "next/image";
import { useState } from "react";
import type { Member, TeamDescription } from "./team-types";

type Props = {
  teams: string[];
  members: Member[];
  heading: string;
  teamDescriptions: TeamDescription[];
};

/**
 * Team filter pills + the member card grid ("Our six teams" section).
 * Lives in its own client file because the pills need state, while page.tsx stays a server component.
 */
export default function TeamDirectory({ teams, members, heading, teamDescriptions }: Props) {
  const [activeTeam, setActiveTeam] = useState<string | null>(null); // null = "All"
  const visible = activeTeam ? members.filter((m) => m.team === activeTeam) : members;
  const activeDescription = activeTeam
    ? teamDescriptions.find((item) => item.team === activeTeam)?.description ??
      `[${activeTeam.startsWith("[") && activeTeam.endsWith("]") ? activeTeam.slice(1, -1) : activeTeam} Description]`
    : null;

  return (
    <>
      <h2 id="teams-heading" className="text-2xl font-semibold leading-tight tracking-tight text-[#1b2a6b] md:text-3xl">
        {activeTeam ?? heading}
      </h2>
      {activeDescription && (
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3a3a44] sm:text-base">
          {activeDescription}
        </p>
      )}

      <div role="group" aria-label="Filter members by team" className="mt-5 flex flex-wrap gap-2">
        <FilterPill label="All" pressed={activeTeam === null} onClick={() => setActiveTeam(null)} />
        {teams.map((team) => (
          <FilterPill key={team} label={team} pressed={activeTeam === team} onClick={() => setActiveTeam(team)} />
        ))}
      </div>

      {/* Announces the result count to screen readers when the filter changes */}
      <p role="status" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "member" : "members"}
        {activeTeam ? ` on ${activeTeam}` : ""}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-2xl border-2 border-yep-beige px-6 py-12 text-center text-sm text-[#3a3a44]">
          No members listed for {activeTeam} yet.
        </p>
      )}
    </>
  );
}

function FilterPill({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`h-11 shrink-0 whitespace-nowrap rounded-lg border-2 px-4 text-[13px] font-semibold text-[#1b2a6b] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b2a6b] sm:h-10 lg:h-9 ${
        pressed ? "border-[#1b2a6b] bg-yep-dark-yellow" : "border-yep-beige bg-white hover:border-[#1b2a6b] hover:bg-yep-cream"
      }`}
    >
      {label}
    </button>
  );
}

function MemberCard({ member }: { member: Member }) {
  // "Marketing Director · ’26", leaving out whichever part is blank
  const details = [member.role, member.classYear && `’${member.classYear}`].filter(Boolean).join(" · ");

  return (
    <li className="flex min-w-0 flex-col items-center rounded-2xl border-2 border-yep-beige bg-white px-3 pb-5 pt-5 text-center sm:px-4 sm:pb-6 sm:pt-6">
      <div className="relative flex size-20 items-center justify-center overflow-hidden rounded-[26px] bg-[#ece8dc] sm:size-24 sm:rounded-[32px]">
        {member.photo ? (
          <Image src={member.photo.url} alt={member.photo.alt} fill sizes="96px" className="object-cover" />
        ) : (
          <span aria-hidden="true" className="text-[11px] font-semibold text-[#5a5850]">
            [Photo]
          </span>
        )}
      </div>

      <h3 className="mt-3 text-[15px] font-semibold leading-tight text-[#1b2a6b] [overflow-wrap:anywhere] sm:mt-4 sm:text-base">
        {member.name}
      </h3>
      {details && (
        <p className="mt-1 text-xs leading-snug text-[#3a3a44] [overflow-wrap:anywhere] sm:text-[13px] sm:leading-normal">
          {details}
        </p>
      )}
      {member.team && (
        <p className="mt-3 rounded-md bg-[#fff4c2] px-2 py-0.5 text-[11px] font-semibold leading-[18px] text-[#1b2a6b]">
          {member.team}
        </p>
      )}
    </li>
  );
}
