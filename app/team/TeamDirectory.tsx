"use client";

import Image from "next/image";
import { useState } from "react";

export type Member = {
  name: string;
  role: string; // e.g. "Marketing Director"
  team: string; // must match one of the names in TEAMS (app/team/page.tsx)
  classYear: string; // two digits, shown as ’26
  photo?: string; // e.g. "/team/jane-doe.jpg" from /public; leave empty for the placeholder
};

type Props = {
  teams: string[];
  members: Member[];
};

/**
 * Team filter pills + the member card grid ("Our six teams" section).
 * Lives in its own client file because the pills need state, while page.tsx stays a server component.
 */
export default function TeamDirectory({ teams, members }: Props) {
  const [activeTeam, setActiveTeam] = useState<string | null>(null); // null = "All"
  const visible = activeTeam ? members.filter((m) => m.team === activeTeam) : members;

  return (
    <>
      <div role="group" aria-label="Filter members by team" className="mt-6 flex flex-wrap gap-2.5">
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
        <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((member, i) => (
            <MemberCard key={`${member.team}-${member.name}-${i}`} member={member} />
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-[20px] border-2 border-yep-beige px-6 py-12 text-center font-(family-name:--font-nunito-sans) text-[15px] text-[#3a3a44]">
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
      className={`h-11 rounded-lg border-2 px-[19px] font-(family-name:--font-nunito-sans) text-sm font-bold text-[#1b2a6b] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b2a6b] ${
        pressed ? "border-[#1b2a6b] bg-yep-dark-yellow" : "border-yep-beige bg-white hover:border-[#1b2a6b] hover:bg-yep-cream"
      }`}
    >
      {label}
    </button>
  );
}

function MemberCard({ member }: { member: Member }) {
  return (
    <li className="flex flex-col items-center rounded-[20px] border-2 border-yep-beige bg-white px-4 pb-6 pt-7 text-center">
      <div className="relative flex size-32 items-center justify-center overflow-hidden rounded-[44px] bg-[#ece8dc]">
        {member.photo ? (
          <Image src={member.photo} alt={member.name} fill sizes="128px" className="object-cover" />
        ) : (
          <span aria-hidden="true" className="font-(family-name:--font-nunito-sans) text-[11px] font-bold text-[#5a5850]">
            [Photo]
          </span>
        )}
      </div>

      <h3 className="mt-4 font-(family-name:--font-fredoka) text-[22px] font-semibold leading-tight text-[#1b2a6b]">
        {member.name}
      </h3>
      <p className="font-(family-name:--font-nunito-sans) text-[15px] font-semibold text-[#3a3a44]">
        {member.role} · ’{member.classYear}
      </p>
      <p className="mt-2.5 rounded-md bg-[#fff4c2] px-2.5 py-0.5 font-(family-name:--font-nunito-sans) text-xs font-bold leading-[18px] text-[#1b2a6b]">
        {member.team}
      </p>
    </li>
  );
}
