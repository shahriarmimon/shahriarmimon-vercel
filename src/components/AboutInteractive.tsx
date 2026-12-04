"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  EDUCATION,
  ORGANIZATIONS,
  RESEARCH_EXPERIENCE,
  SKILLS_GROUPS,
  type SkillGroup,
} from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

type ToolkitFilter = "all" | SkillGroup["id"];

export function AboutInteractive() {
  const [activeGroup, setActiveGroup] = useState<ToolkitFilter>("all");

  const visibleGroups =
    activeGroup === "all"
      ? SKILLS_GROUPS
      : SKILLS_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <div className="space-y-14">
      {/* Interactive Technical Toolkit */}
      <Reveal>
        <section className="rounded-2xl border border-[#DCE4DF] bg-white p-6 shadow-[0_4px_18px_rgba(10,26,20,0.04)] sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[0.72rem] font-semibold tracking-wider text-[#166534] uppercase">
                Capabilities
              </div>
              <h2 className="font-serif text-[1.6rem] font-medium text-[#0A1A14]">
                Research &amp; Technical Toolkit
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter skills by domain"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "computational", label: "Computational" },
                  { id: "wetlab", label: "Wet Lab" },
                  { id: "data", label: "Data" },
                  { id: "leadership", label: "Leadership" },
                ] as const
              ).map((tab) => {
                const active = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGroup(tab.id)}
                    className={`relative rounded-full border px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors ${
                      active
                        ? "border-[#091511] text-white"
                        : "border-[#DCE4DF] bg-[#F4F7F5] text-[#4B5E56] hover:border-[#166534]/40 hover:text-[#0A1A14]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="toolkit-tab"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#091511]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {visibleGroups.map((group, idx) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-[#DCE4DF] bg-[#F4F7F5]/75 p-5"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        idx % 2 === 0 ? "bg-[#166534]" : "bg-[#2563EB]"
                      }`}
                    />
                    <h3 className="text-[1rem] font-semibold text-[#0A1A14]">
                      {group.label}
                    </h3>
                  </div>
                  <p className="mb-3.5 text-[0.86rem] leading-relaxed text-[#4B5E56]">
                    {group.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#DCE4DF] bg-white px-2.5 py-1 font-mono text-[0.74rem] text-[#30433B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </section>
      </Reveal>

      {/* Education + Research Experience Side-by-Side on Wide Screens */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <section>
            <div className="mb-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
              Degree
            </div>
            <h2 className="mb-4 font-serif text-[1.5rem] font-medium text-[#0A1A14]">
              Education
            </h2>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <SpotlightCard
                  key={edu.degree}
                  accent="emerald"
                  className="p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DCE4DF] bg-white p-1.5">
                      <Image
                        src={edu.logo}
                        alt={edu.logoAlt}
                        width={46}
                        height={46}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[0.74rem] font-semibold text-[#166534]">
                        {edu.period}
                      </span>
                      <h3 className="mt-2 text-[1.08rem] leading-snug font-semibold text-[#0A1A14]">
                        {edu.degree}
                      </h3>
                      <div className="mt-1 text-[0.92rem] font-medium text-[#30433B]">
                        {edu.institution} &middot; {edu.location}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {edu.details.map((detail) => (
                          <span
                            key={detail}
                            className="rounded-md border border-[#DCE4DF] bg-[#F4F7F5] px-2.5 py-0.5 font-mono text-[0.76rem] text-[#30433B]"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.05} className="lg:col-span-7">
          <section>
            <div className="mb-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Appointment
            </div>
            <h2 className="mb-4 font-serif text-[1.5rem] font-medium text-[#0A1A14]">
              Research Experience
            </h2>
            <div className="space-y-4">
              {RESEARCH_EXPERIENCE.map((exp) => (
                <SpotlightCard
                  key={exp.role}
                  accent="cobalt"
                  className="p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DCE4DF] bg-white p-1.5">
                      <Image
                        src={exp.logo}
                        alt={exp.logoAlt}
                        width={46}
                        height={46}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <h3 className="text-[1.08rem] font-semibold text-[#0A1A14]">
                          {exp.role}
                        </h3>
                        <span className="shrink-0 font-mono text-[0.78rem] font-medium text-[#1D4ED8]">
                          {exp.period}
                        </span>
                      </div>
                      <div className="mt-0.5 mb-3 text-[0.94rem] font-medium text-[#30433B]">
                        {exp.department} &middot; {exp.institution}
                      </div>
                      <ul className="list-disc space-y-2 pl-5 text-[0.93rem] leading-relaxed text-[#4B5E56]">
                        {exp.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      {/* Clubs & Organizations Timeline */}
      <Reveal>
        <section>
          <div className="mb-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
            Service &amp; Leadership
          </div>
          <h2 className="mb-5 font-serif text-[1.5rem] font-medium text-[#0A1A14]">
            Clubs &amp; Organizations
          </h2>
          <div className="relative space-y-4 border-l-2 border-[#DCE4DF] pl-5 sm:pl-7">
            {ORGANIZATIONS.map((org) => (
              <div
                key={`${org.role}-${org.organization}`}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[26px] h-3 w-3 rounded-full border-2 border-[#166534] bg-[#F4F7F5] sm:-left-[35px]"
                />
                <SpotlightCard accent="emerald" className="p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DCE4DF] bg-white p-1.5">
                      <Image
                        src={org.logo}
                        alt={org.logoAlt}
                        width={44}
                        height={44}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <h3 className="text-[1.06rem] font-semibold text-[#0A1A14]">
                          {org.role}
                        </h3>
                        <span className="shrink-0 font-mono text-[0.8rem] text-[#4B5E56]">
                          {org.period}
                        </span>
                      </div>
                      <div className="mt-0.5 mb-2.5 text-[0.94rem] font-medium text-[#30433B]">
                        {org.organization}
                      </div>
                      <ul className="list-disc space-y-1.5 pl-5 text-[0.93rem] leading-relaxed text-[#4B5E56]">
                        {org.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
