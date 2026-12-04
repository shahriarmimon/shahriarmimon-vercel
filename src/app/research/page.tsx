import type { Metadata } from "next";
import {
  ACTIVE_PROJECTS,
  PREVIOUS_PROJECTS,
  PUBLICATIONS,
} from "@/data/profile";
import { ResearchExplorer } from "@/components/ResearchExplorer";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Interactive explorer of active research projects, completed investigations, and peer-reviewed publications of Shahriar Mannan Imon Talukder.",
};

export default function ResearchPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Scholarship & Projects"
        title="Research"
        subtitle="Computational plant biophysics, structural drug screening, crop phenomics, and peer-reviewed publications."
      />

      <div className="mx-auto w-full max-w-[1160px] px-5 py-12 sm:py-14 md:px-8">
        <ResearchExplorer
          activeProjects={ACTIVE_PROJECTS}
          publications={PUBLICATIONS}
          previousProjects={PREVIOUS_PROJECTS}
        />
      </div>
    </div>
  );
}
