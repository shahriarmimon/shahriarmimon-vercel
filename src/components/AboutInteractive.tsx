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

type ToolkitFilter = "all" | SkillGroup["id"];

export function AboutInteractive() {
  const [activeGroup, setActiveGroup] = useState<ToolkitFilter>("all");

  const visibleGroups =
    activeGroup === "all"
      ? SKILLS_GROUPS
      : SKILLS_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <div className="space-y-12">
      {/* Interactive Technical Toolkit */}
      <Reveal>
        <section className="rounded-2xl border border-[#DFE6E1] bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
                Capabilities
              </div>
              <h2 className="font-serif text-[1.35rem] font-semibold text-[#10211A]">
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
                    className={`relative rounded-full border px-3 py-1 text-[0.78rem] font-medium transition-colors ${
                      active
                        ? "border-[#10211A] text-white"
                        : "border-[#DFE6E1] bg-[#FAFBF9] text-[#5C6F66] hover:border-[#166534]/40 hover:text-[#10211A]"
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
                        className="absolute inset-0 rounded-full bg-[#10211A]"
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
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {visibleGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-[#DFE6E1] bg-[#FAFBF9] p-4"
                >
                  <h3 className="mb-1 text-[0.95rem] font-semibold text-[#10211A]">
                    {group.label}
                  </h3>
                  <p className="mb-3 text-[0.83rem] leading-relaxed text-[#5C6F66]">
                    {group.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#DFE6E1] bg-white px-2.5 py-0.5 font-mono text-[0.72rem] text-[#34453E]"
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

      {/* Section 1: Education */}
      <Reveal>
        <section>
          <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
            Education
          </h2>
          <div className="relative border-l border-[#DFE6E1] pl-5 sm:pl-7">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="relative pb-2">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[#166534] bg-[#FAFBF9] sm:-left-[33px]"
                />
                <div className="flex items-start gap-4 rounded-xl border border-[#DFE6E1] bg-white p-5">
                  <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DFE6E1] bg-white p-1.5">
                    <Image
                      src={edu.logo}
                      alt={edu.logoAlt}
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <h3 className="text-[1.06rem] font-semibold text-[#10211A]">
                        {edu.degree}
                      </h3>
                      <span className="shrink-0 font-mono text-[0.82rem] text-[#5C6F66]">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[0.94rem] font-medium text-[#34453E]">
                      {edu.institution} &middot; {edu.location}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {edu.details.map((detail) => (
                        <span
                          key={detail}
                          className="rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-2.5 py-0.5 font-mono text-[0.78rem] text-[#34453E]"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Section 2: Research Experience */}
      <Reveal>
        <section>
          <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
            Research Experience
          </h2>
          <div className="relative border-l border-[#DFE6E1] pl-5 sm:pl-7">
            {RESEARCH_EXPERIENCE.map((exp) => (
              <div key={exp.role} className="relative pb-2">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[#1D4ED8] bg-[#FAFBF9] sm:-left-[33px]"
                />
                <div className="flex items-start gap-4 rounded-xl border border-[#DFE6E1] bg-white p-5">
                  <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DFE6E1] bg-white p-1.5">
                    <Image
                      src={exp.logo}
                      alt={exp.logoAlt}
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <h3 className="text-[1.06rem] font-semibold text-[#10211A]">
                        {exp.role}
                      </h3>
                      <span className="shrink-0 font-mono text-[0.82rem] text-[#5C6F66]">
                        {exp.period}
                      </span>
                    </div>
                    <div className="mt-0.5 mb-2.5 text-[0.94rem] font-medium text-[#34453E]">
                      {exp.department} &middot; {exp.institution}
                    </div>
                    <ul className="list-disc space-y-1.5 pl-5 text-[0.94rem] leading-relaxed text-[#34453E]">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Section 3: Clubs & Organizations */}
      <Reveal>
        <section>
          <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
            Clubs &amp; Organizations
          </h2>
          <div className="relative space-y-4 border-l border-[#DFE6E1] pl-5 sm:pl-7">
            {ORGANIZATIONS.map((org) => (
              <div
                key={`${org.role}-${org.organization}`}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[#166534] bg-[#FAFBF9] sm:-left-[33px]"
                />
                <div className="flex items-start gap-4 rounded-xl border border-[#DFE6E1] bg-white p-5 transition-colors hover:border-[#166534]/35">
                  <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DFE6E1] bg-white p-1.5">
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
                      <h3 className="text-[1.06rem] font-semibold text-[#10211A]">
                        {org.role}
                      </h3>
                      <span className="shrink-0 font-mono text-[0.82rem] text-[#5C6F66]">
                        {org.period}
                      </span>
                    </div>
                    <div className="mt-0.5 mb-2.5 text-[0.94rem] font-medium text-[#34453E]">
                      {org.organization}
                    </div>
                    <ul className="list-disc space-y-1.5 pl-5 text-[0.94rem] leading-relaxed text-[#34453E]">
                      {org.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
