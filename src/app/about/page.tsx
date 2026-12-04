import type { Metadata } from "next";
import { AboutInteractive } from "@/components/AboutInteractive";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, technical toolkit, education, research appointments, and leadership roles of Shahriar Mannan Imon Talukder.",
};

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Academic Profile"
        title="About Me"
        subtitle="Education, laboratory research, technical capabilities, and institutional leadership."
      />

      <div className="mx-auto w-full max-w-[1160px] px-5 py-12 sm:py-14 md:px-8">
        <AboutInteractive />
      </div>
    </div>
  );
}
