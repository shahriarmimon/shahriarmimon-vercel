import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Dna,
  Droplets,
  Leaf,
  Microscope,
  Sprout,
} from "lucide-react";
import {
  ABOUT_SUMMARY,
  PUBLICATIONS,
  RESEARCH_INTERESTS,
  SITE_CONFIG,
  type ResearchInterest,
} from "@/data/profile";
import { getAllPosts, formatDate } from "@/lib/blog";
import { AwardsCarousel } from "@/components/AwardsCarousel";
import { RichText } from "@/components/RichText";
import { LlpsSimulator } from "@/components/LlpsSimulator";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

function InterestIcon({ id }: { id: ResearchInterest["id"] }) {
  const cls = "h-5 w-5 shrink-0 text-[#166534]";
  switch (id) {
    case "stress":
      return <Leaf className={cls} />;
    case "condensates":
      return <Droplets className={cls} />;
    case "microbe":
      return <Microscope className={cls} />;
    case "breeding":
      return <Dna className={cls} />;
  }
}

export default function HomePage() {
  const latestPost = getAllPosts()[0];
  const latestPub = PUBLICATIONS[0];

  return (
    <div className="space-y-14">
      {/* Academic Dossier Hero */}
      <Reveal>
        <section className="border-b border-[#DFE6E1] pb-10">
          <div className="flex flex-col items-center gap-7 text-center sm:flex-row sm:items-start sm:text-left">
            <div className="relative shrink-0">
              <div className="overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white p-1.5 shadow-[0_8px_24px_rgba(16,33,26,0.08)]">
                <Image
                  src="/images/profile.png"
                  alt={SITE_CONFIG.fullName}
                  width={156}
                  height={156}
                  priority
                  className="h-[136px] w-[136px] rounded-xl object-cover sm:h-[156px] sm:w-[156px]"
                />
              </div>
              <div
                className="llps-droplet absolute -right-2 -bottom-2 hidden items-center justify-center rounded-full border border-[#DFE6E1] bg-white p-1.5 shadow-sm sm:flex"
                aria-hidden="true"
                title="Plant Stress Biophysics"
              >
                <Sprout className="h-4 w-4 text-[#166534]" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#DFE6E1] bg-white px-3 py-1 font-mono text-[0.73rem] tracking-wide text-[#5C6F66] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#166534]" />
                <span>
                  B.Sc. Agriculture (Hons) &middot; {SITE_CONFIG.location}
                </span>
              </div>

              <h1 className="font-serif text-[2rem] leading-[1.16] font-semibold tracking-[-0.02em] text-[#10211A] sm:text-[2.4rem]">
                {SITE_CONFIG.fullName}
              </h1>

              <p className="mt-2 mb-5 text-[0.98rem] leading-relaxed text-[#5C6F66]">
                {SITE_CONFIG.tagline}
              </p>

              {/* Profile Pills: Explicit Full Email + Copy + Scholar, ORCID, LinkedIn (no GitHub) */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#DFE6E1] bg-white px-3.5 py-1.5 text-[0.84rem] font-medium text-[#10211A] shadow-[0_1px_2px_rgba(16,33,26,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#166534]/45 hover:bg-[#F1F5F2] hover:no-underline"
                >
                  <img
                    src="/images/links/email.svg"
                    alt="Email"
                    width={15}
                    height={15}
                    className="h-3.5 w-3.5 shrink-0 object-contain"
                  />
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>

                <CopyEmailButton email={SITE_CONFIG.email} variant="pill" />

                <a
                  href={SITE_CONFIG.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFE6E1] bg-white px-3.5 py-1.5 text-[0.84rem] font-medium text-[#10211A] shadow-[0_1px_2px_rgba(16,33,26,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:bg-[#F1F5F2] hover:no-underline"
                >
                  <img
                    src="/images/links/google-scholar.svg"
                    alt="Google Scholar"
                    width={15}
                    height={15}
                    className="h-3.5 w-3.5 shrink-0 object-contain"
                  />
                  <span>Google Scholar</span>
                </a>

                <a
                  href={SITE_CONFIG.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFE6E1] bg-white px-3.5 py-1.5 text-[0.84rem] font-medium text-[#10211A] shadow-[0_1px_2px_rgba(16,33,26,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#166534]/45 hover:bg-[#F1F5F2] hover:no-underline"
                >
                  <img
                    src="/images/links/orcid.svg"
                    alt="ORCID"
                    width={15}
                    height={15}
                    className="h-3.5 w-3.5 shrink-0 object-contain"
                  />
                  <span>ORCID</span>
                </a>

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFE6E1] bg-white px-3.5 py-1.5 text-[0.84rem] font-medium text-[#10211A] shadow-[0_1px_2px_rgba(16,33,26,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:bg-[#F1F5F2] hover:no-underline"
                >
                  <img
                    src="/images/links/linkedin.svg"
                    alt="LinkedIn"
                    width={15}
                    height={15}
                    className="h-3.5 w-3.5 shrink-0 object-contain"
                  />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* About & Research Vision */}
      <Reveal>
        <section>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-[1.5rem] font-semibold tracking-[-0.015em] text-[#10211A]">
              About
            </h2>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-[0.86rem] font-medium text-[#166534] hover:underline"
            >
              <span>Academic background</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4 text-[0.98rem] leading-[1.78] text-[#34453E]">
            {ABOUT_SUMMARY.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-6 rounded-r-xl border border-[#DFE6E1] border-l-[3px] border-l-[#166534] bg-[#F1F5F2]/80 px-5 py-4">
            <div className="mb-1 font-mono text-[0.72rem] font-semibold tracking-[0.08em] text-[#166534] uppercase">
              Research Vision
            </div>
            <p className="text-[0.95rem] leading-relaxed text-[#34453E]">
              {ABOUT_SUMMARY.vision}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Research Interests */}
      <section>
        <Reveal>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-[1.5rem] font-semibold tracking-[-0.015em] text-[#10211A]">
              Research Interests
            </h2>
            <Link
              href="/research"
              className="inline-flex items-center gap-1 text-[0.86rem] font-medium text-[#166534] hover:underline"
            >
              <span>Projects &amp; papers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {RESEARCH_INTERESTS.map((item) => (
            <StaggerItem key={item.id}>
              <div className="h-full rounded-xl border border-[#DFE6E1] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#166534]/35 hover:shadow-[0_6px_18px_rgba(16,33,26,0.05)]">
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F2]">
                    <InterestIcon id={item.id} />
                  </span>
                  <h3 className="text-[0.98rem] font-semibold text-[#10211A]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[0.89rem] leading-relaxed text-[#5C6F66]">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Interactive Biophysical LLPS Stress Granule Simulator */}
      <Reveal>
        <section>
          <LlpsSimulator />
        </section>
      </Reveal>

      {/* Selected Highlights: Latest Paper + Latest Blog Note */}
      {(latestPub || latestPost) && (
        <Reveal>
          <section>
            <h2 className="mb-4 font-serif text-[1.5rem] font-semibold tracking-[-0.015em] text-[#10211A]">
              Recent Highlights
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {latestPub && (
                <div className="flex flex-col justify-between rounded-xl border border-[#DFE6E1] bg-white p-5 transition-all hover:border-[#1D4ED8]/35 hover:shadow-[0_6px_18px_rgba(16,33,26,0.05)]">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-[#1D4ED8] uppercase">
                        Latest Paper &middot; {latestPub.venue} {latestPub.year}
                      </span>
                    </div>
                    <h3 className="mb-2 font-serif text-[1.08rem] leading-snug font-semibold text-[#10211A]">
                      <RichText runs={latestPub.titleRuns} />
                    </h3>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#F1F5F2] pt-3">
                    <a
                      href={latestPub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[0.84rem] font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link
                      href="/research"
                      className="text-[0.82rem] font-medium text-[#5C6F66] hover:text-[#10211A]"
                    >
                      All publications
                    </Link>
                  </div>
                </div>
              )}

              {latestPost && (
                <div className="flex flex-col justify-between rounded-xl border border-[#DFE6E1] bg-white p-5 transition-all hover:border-[#166534]/35 hover:shadow-[0_6px_18px_rgba(16,33,26,0.05)]">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-[#166534] uppercase">
                        {latestPost.category}
                      </span>
                      <span className="font-mono text-[0.74rem] text-[#5C6F66]">
                        {formatDate(latestPost.date)}
                      </span>
                    </div>
                    <h3 className="mb-2 font-serif text-[1.08rem] leading-snug font-semibold text-[#10211A]">
                      <Link
                        href={`/blog/${encodeURIComponent(latestPost.slug)}`}
                        className="text-inherit hover:text-[#166534] hover:no-underline"
                      >
                        {latestPost.title}
                      </Link>
                    </h3>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#F1F5F2] pt-3">
                    <Link
                      href={`/blog/${encodeURIComponent(latestPost.slug)}`}
                      className="inline-flex items-center gap-1 text-[0.84rem] font-semibold text-[#166534] hover:underline"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/blog"
                      className="text-[0.82rem] font-medium text-[#5C6F66] hover:text-[#10211A]"
                    >
                      All posts
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </section>
        </Reveal>
      )}

      {/* Awards & Honors Carousel */}
      <Reveal>
        <section>
          <h2 className="font-serif text-[1.5rem] font-semibold tracking-[-0.015em] text-[#10211A]">
            Awards &amp; Honors
          </h2>
          <AwardsCarousel />
        </section>
      </Reveal>
    </div>
  );
}
