import type { Metadata } from "next";
import Image from "next/image";
import {
  EDUCATION,
  ORGANIZATIONS,
  RESEARCH_EXPERIENCE,
} from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, education, research appointments, and leadership roles of Shahriar Mannan Imon Talukder.",
};

export default function AboutPage() {
  return (
    <div>
      <h1 className="mb-8 border-b border-[#DFE6E1] pb-4 font-serif text-[2rem] font-semibold tracking-[-0.02em] text-[#10211A]">
        About Me
      </h1>

      {/* Section 1: Education */}
      <section className="mb-12">
        <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
          Education
        </h2>
        <div className="divide-y divide-[#DFE6E1] rounded-xl border border-[#DFE6E1] bg-white px-5">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="flex items-start gap-4 py-5">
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
          ))}
        </div>
      </section>

      {/* Section 2: Research Experience */}
      <section className="mb-12">
        <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
          Research Experience
        </h2>
        <div className="divide-y divide-[#DFE6E1] rounded-xl border border-[#DFE6E1] bg-white px-5">
          {RESEARCH_EXPERIENCE.map((exp) => (
            <div key={exp.role} className="flex items-start gap-4 py-5">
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
          ))}
        </div>
      </section>

      {/* Section 3: Clubs & Organizations */}
      <section>
        <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
          Clubs &amp; Organizations
        </h2>
        <div className="divide-y divide-[#DFE6E1] rounded-xl border border-[#DFE6E1] bg-white px-5">
          {ORGANIZATIONS.map((org) => (
            <div
              key={`${org.role}-${org.organization}`}
              className="flex items-start gap-4 py-5"
            >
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
          ))}
        </div>
      </section>
    </div>
  );
}
