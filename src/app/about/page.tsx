import type { Metadata } from "next";
import { AboutInteractive } from "@/components/AboutInteractive";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, technical toolkit, education, research appointments, and leadership roles of Shahriar Mannan Imon Talukder.",
};

export default function AboutPage() {
  return (
    <div>
      <h1 className="mb-8 border-b border-[#DFE6E1] pb-4 font-serif text-[2rem] font-semibold tracking-[-0.02em] text-[#10211A]">
        About Me
      </h1>

      <AboutInteractive />
    </div>
  );
}
