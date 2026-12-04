import type { Metadata } from "next";
import {
  ACTIVE_PROJECTS,
  PREVIOUS_PROJECTS,
  PUBLICATIONS,
} from "@/data/profile";
import { ResearchExplorer } from "@/components/ResearchExplorer";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Interactive explorer of active research projects, completed investigations, and peer-reviewed publications of Shahriar Mannan Imon Talukder.",
};

export default function ResearchPage() {
  return (
    <div>
      <h1 className="mb-7 border-b border-[#DFE6E1] pb-4 font-serif text-[2rem] font-semibold tracking-[-0.02em] text-[#10211A]">
        Research
      </h1>

      <ResearchExplorer
        activeProjects={ACTIVE_PROJECTS}
        publications={PUBLICATIONS}
        previousProjects={PREVIOUS_PROJECTS}
      />
    </div>
  );
}
