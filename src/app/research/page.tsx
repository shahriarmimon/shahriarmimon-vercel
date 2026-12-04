import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  ACTIVE_PROJECTS,
  PREVIOUS_PROJECTS,
  PUBLICATIONS,
} from "@/data/profile";
import { RichText } from "@/components/RichText";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Active research projects, completed investigations, and peer-reviewed publications of Shahriar Mannan Imon Talukder.",
};

export default function ResearchPage() {
  return (
    <div>
      <h1 className="mb-8 border-b border-[#DFE6E1] pb-4 font-serif text-[2rem] font-semibold tracking-[-0.02em] text-[#10211A]">
        Research
      </h1>

      {/* Section 1: Active Projects */}
      <section className="mb-12">
        <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
          Active Projects
        </h2>
        <div className="space-y-4">
          {ACTIVE_PROJECTS.map((proj) => (
            <div
              key={proj.titleRuns.map((r) => r.text).join("")}
              className="rounded-xl border border-[#DFE6E1] bg-white p-5 sm:p-6"
            >
              <div className="mb-1.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="text-[1.08rem] leading-snug font-semibold text-[#10211A]">
                  <RichText runs={proj.titleRuns} />
                </h3>
                <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[0.74rem] font-medium text-[#166534]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  {proj.period}
                </span>
              </div>
              <div className="mb-3 text-[0.92rem] font-medium text-[#5C6F66]">
                {proj.subtitle}
              </div>
              <p className="text-[0.95rem] leading-relaxed text-[#34453E]">
                <RichText runs={proj.descriptionRuns} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Peer-Reviewed Publications */}
      <section className="mb-12">
        <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
          Peer-Reviewed Publications
        </h2>
        <div className="space-y-4">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.doiUrl}
              className="rounded-xl border border-[#DFE6E1] bg-white p-5 transition-colors hover:border-[#1D4ED8]/35 sm:p-6"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[0.78rem] font-semibold tracking-wider text-[#1D4ED8] uppercase">
                  {pub.venue} &middot; {pub.year}
                </span>
                <span className="font-mono text-[0.74rem] text-[#5C6F66]">
                  DOI: {pub.doiLabel}
                </span>
              </div>

              <h3 className="mb-2.5 font-serif text-[1.18rem] leading-snug font-semibold text-[#10211A]">
                <RichText runs={pub.titleRuns} />
              </h3>

              <div className="mb-4 text-[0.92rem] leading-relaxed text-[#5C6F66]">
                <RichText runs={pub.authors} />
              </div>

              <a
                href={pub.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#10211A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8] hover:no-underline"
              >
                <span>Read Article</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Previous Projects */}
      <section>
        <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
          Previous Projects
        </h2>
        <div className="divide-y divide-[#DFE6E1] rounded-xl border border-[#DFE6E1] bg-white px-5">
          {PREVIOUS_PROJECTS.map((proj) => (
            <div
              key={proj.titleRuns.map((r) => r.text).join("")}
              className="py-5"
            >
              <div className="mb-1 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <h3 className="text-[1.06rem] font-semibold text-[#10211A]">
                  <RichText runs={proj.titleRuns} />
                </h3>
                <span className="shrink-0 font-mono text-[0.82rem] text-[#5C6F66]">
                  {proj.period}
                </span>
              </div>
              <div className="mb-2 text-[0.92rem] font-medium text-[#5C6F66]">
                {proj.subtitle}
              </div>
              <p className="text-[0.94rem] leading-relaxed text-[#34453E]">
                <RichText runs={proj.descriptionRuns} />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
