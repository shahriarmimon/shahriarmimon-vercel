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
import { SpotlightCard } from "@/components/SpotlightCard";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

function InterestIcon({ id }: { id: ResearchInterest["id"] }) {
  const cls = "h-5 w-5 shrink-0";
  switch (id) {
    case "stress":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#166534]">
          <Leaf className={cls} />
        </span>
      );
    case "condensates":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
          <Droplets className={cls} />
        </span>
      );
    case "microbe":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#0F766E]">
          <Microscope className={cls} />
        </span>
      );
    case "breeding":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
          <Dna className={cls} />
        </span>
      );
  }
}

const SNAPSHOT_STATS = [
  {
    value: "3",
    label: "Peer-Reviewed Papers",
    sub: "PLoS ONE, Clean WAS, Ecology J.",
  },
  {
    value: "463",
    label: "Tomato Pedigrees",
    sub: "P -> F4 Phenomics at SAU",
  },
  {
    value: "400+",
    label: "Student Members",
    sub: "IAAS Bangladesh IUBAT",
  },
  {
    value: "4",
    label: "National & Merit Honors",
    sub: "Syngenta, BARI, IUBAT",
  },
];

export default function HomePage() {
  const latestPost = getAllPosts()[0];
  const latestPub = PUBLICATIONS[0];

  return (
    <div>
      {/* Band 1: Full-Bleed Deep Botanical Obsidian Hero */}
      <section className="hero-mesh relative overflow-hidden border-b border-white/10 text-white">
        <div
          aria-hidden="true"
          className="microscopy-grid pointer-events-none absolute inset-0 opacity-65"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 pt-12 pb-14 sm:pt-16 sm:pb-16 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Columns: Headline, CTAs & Academic Identity */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[0.74rem] tracking-wider text-[#34D399] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399]" />
                  <span>
                    B.Sc. Agriculture (Hons) &middot; {SITE_CONFIG.location}
                  </span>
                </div>

                <h1 className="font-serif text-[2.5rem] leading-[1.06] font-medium tracking-[-0.025em] text-white sm:text-[3.35rem] lg:text-[3.85rem]">
                  {SITE_CONFIG.fullName}
                </h1>

                <p className="mt-4 max-w-[600px] text-[1.05rem] leading-relaxed text-[#B8CEC4] sm:text-[1.14rem]">
                  {SITE_CONFIG.tagline}. Exploring how crop cells convert heat,
                  drought, and salinity cues into rapid biophysical action.
                </p>

                {/* Primary Hero CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-[0.92rem] font-semibold text-[#052016] shadow-[0_0_28px_rgba(16,185,129,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399] hover:no-underline"
                  >
                    <span>Explore Research</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={SITE_CONFIG.cvMailto}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-[0.92rem] font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:no-underline"
                  >
                    <span>Request CV</span>
                    <ArrowUpRight className="h-4 w-4 text-[#34D399]" />
                  </a>
                </div>

                {/* Scholarly Links & Explicit Full Email */}
                <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.83rem] font-medium text-white backdrop-blur-sm transition-colors hover:border-[#34D399]/60 hover:bg-white/10 hover:no-underline"
                  >
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white p-[2.5px]">
                      <img
                        src="/images/links/email.svg"
                        alt="Email"
                        width={12}
                        height={12}
                        className="h-3 w-3 shrink-0 object-contain"
                      />
                    </span>
                    <span className="break-all">{SITE_CONFIG.email}</span>
                  </a>

                  <CopyEmailButton email={SITE_CONFIG.email} variant="dark" />

                  <a
                    href={SITE_CONFIG.scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.83rem] font-medium text-[#D6E5DF] backdrop-blur-sm transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10 hover:text-white hover:no-underline"
                  >
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white p-[2.5px]">
                      <img
                        src="/images/links/google-scholar.svg"
                        alt="Google Scholar"
                        width={12}
                        height={12}
                        className="h-3 w-3 shrink-0 object-contain"
                      />
                    </span>
                    <span>Google Scholar</span>
                  </a>

                  <a
                    href={SITE_CONFIG.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.83rem] font-medium text-[#D6E5DF] backdrop-blur-sm transition-colors hover:border-[#34D399]/60 hover:bg-white/10 hover:text-white hover:no-underline"
                  >
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white p-[2.5px]">
                      <img
                        src="/images/links/orcid.svg"
                        alt="ORCID"
                        width={12}
                        height={12}
                        className="h-3 w-3 shrink-0 object-contain"
                      />
                    </span>
                    <span>ORCID</span>
                  </a>

                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.83rem] font-medium text-[#D6E5DF] backdrop-blur-sm transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10 hover:text-white hover:no-underline"
                  >
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white p-[2.5px]">
                      <img
                        src="/images/links/linkedin.svg"
                        alt="LinkedIn"
                        width={12}
                        height={12}
                        className="h-3 w-3 shrink-0 object-contain"
                      />
                    </span>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right 5 Columns: Framed Specimen Portrait */}
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="relative mx-auto max-w-[380px]">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#10B981]/25 via-transparent to-[#38BDF8]/25 blur-xl"
                  />
                  <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-[#10241D] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl">
                      <Image
                        src="/images/profile.png"
                        alt={SITE_CONFIG.fullName}
                        fill
                        priority
                        sizes="(max-width: 1024px) 380px, 420px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Floating Specimen Badge */}
                  <div className="llps-droplet mt-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#091511]/90 px-4 py-3 backdrop-blur-md sm:absolute sm:right-4 sm:bottom-4 sm:left-4 sm:mt-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/20 text-[#34D399]">
                      <Sprout className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[0.84rem] font-semibold text-white">
                        Plant Biophysics &amp; Crop Genetics
                      </div>
                      <div className="truncate font-mono text-[0.72rem] text-[#9BB3A9]">
                        IUBAT &amp; Sher-e-Bangla Agricultural Univ.
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Factual Research Snapshot Strip */}
          <StaggerGroup className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {SNAPSHOT_STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="h-full rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-4 backdrop-blur-sm transition-colors hover:border-[#34D399]/35 hover:bg-white/[0.07]">
                  <div className="font-serif text-[1.95rem] leading-none font-medium text-[#34D399]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[0.88rem] font-semibold text-white">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[0.73rem] text-[#8FA89E]">
                    {stat.sub}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Band 2: About & Research Interests Bento (Light Botanical Stone) */}
      <section className="mx-auto w-full max-w-[1160px] px-5 py-14 sm:py-16 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: About Card + Dark Obsidian Research Vision */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-[#DCE4DF] bg-white p-6 shadow-[0_4px_18px_rgba(10,26,20,0.04)] sm:p-7">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
                      Background
                    </div>
                    <h2 className="font-serif text-[1.75rem] font-medium text-[#0A1A14]">
                      About
                    </h2>
                  </div>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 text-[0.84rem] font-semibold text-[#166534] hover:underline"
                  >
                    <span>Full dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="space-y-3.5 text-[0.95rem] leading-[1.75] text-[#30433B]">
                  {ABOUT_SUMMARY.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-2xl border border-[#10B981]/30 bg-[#091511] p-6 text-white shadow-[0_14px_34px_rgba(9,21,17,0.2)] sm:p-7">
                <div className="mb-2 font-mono text-[0.72rem] font-semibold tracking-[0.09em] text-[#34D399] uppercase">
                  Research Vision
                </div>
                <p className="font-serif text-[1.15rem] leading-relaxed text-[#E4EFEA]">
                  {ABOUT_SUMMARY.vision}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right 7 cols: Research Interests 2x2 Spotlight Grid */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
                    Focus Areas
                  </div>
                  <h2 className="font-serif text-[1.75rem] font-medium text-[#0A1A14]">
                    Research Interests
                  </h2>
                </div>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1 text-[0.86rem] font-semibold text-[#166534] hover:underline"
                >
                  <span>Explore projects &amp; papers</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RESEARCH_INTERESTS.map((item, idx) => (
                <StaggerItem key={item.id}>
                  <SpotlightCard
                    accent={idx % 2 === 1 ? "cobalt" : "emerald"}
                    className="h-full p-6"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <InterestIcon id={item.id} />
                      <h3 className="text-[1.02rem] leading-snug font-semibold text-[#0A1A14]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[0.91rem] leading-relaxed text-[#4B5E56]">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Band 3: Full-Bleed Dark Confocal Biophysics Section */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#07110E] py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="microscopy-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 md:px-8">
          <Reveal>
            <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="mb-1.5 font-mono text-[0.72rem] font-semibold tracking-wider text-[#34D399] uppercase">
                  Biophysical Mechanism
                </div>
                <h2 className="font-serif text-[1.9rem] font-medium text-white sm:text-[2.2rem]">
                  How Stress Triggers Phase Separation Inside Plant Cells
                </h2>
                <p className="mt-2 max-w-[660px] text-[0.96rem] leading-relaxed text-[#A4BDB3]">
                  Under acute thermal shock, intrinsically disordered RNA-binding
                  proteins demix from the dilute cytoplasm into protective
                  stress granules within seconds. Slide the temperature threshold
                  below to observe droplet nucleation and mRNA sequestration.
                </p>
              </div>
              <Link
                href="/blog/biomolecular-condensates-in-crop-genetics"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[0.86rem] font-semibold text-[#34D399] transition-colors hover:border-[#34D399]/50 hover:bg-white/10 hover:no-underline"
              >
                <span>Read Essay on LLPS</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <LlpsSimulator />
          </Reveal>
        </div>
      </section>

      {/* Band 4: Recent Highlights & Magazine Showcase */}
      {(latestPub || latestPost) && (
        <section className="mx-auto w-full max-w-[1160px] px-5 pt-14 md:px-8">
          <Reveal>
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <div>
                <div className="font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
                  Publications &amp; Essays
                </div>
                <h2 className="font-serif text-[1.85rem] font-medium text-[#0A1A14]">
                  Recent Highlights
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {latestPub && (
                <SpotlightCard accent="cobalt" className="p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[0.72rem] font-semibold text-[#1D4ED8] uppercase">
                          Latest Paper &middot; {latestPub.venue} {latestPub.year}
                        </span>
                        <span className="font-mono text-[0.74rem] text-[#4B5E56]">
                          DOI: {latestPub.doiLabel}
                        </span>
                      </div>
                      <h3 className="mb-3 font-serif text-[1.32rem] leading-snug font-medium text-[#0A1A14]">
                        <RichText runs={latestPub.titleRuns} />
                      </h3>
                      <p className="text-[0.88rem] leading-relaxed text-[#4B5E56]">
                        <RichText runs={latestPub.authors} />
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E9F0EC] pt-4">
                      <a
                        href={latestPub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#1D4ED8] hover:underline"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <Link
                        href="/research"
                        className="text-[0.84rem] font-medium text-[#4B5E56] hover:text-[#0A1A14]"
                      >
                        All publications
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              )}

              {latestPost && (
                <SpotlightCard accent="emerald" className="p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#ECFDF5] px-3 py-1 font-mono text-[0.72rem] font-semibold text-[#166534] uppercase">
                          {latestPost.category}
                        </span>
                        <span className="font-mono text-[0.74rem] text-[#4B5E56]">
                          {formatDate(latestPost.date)} &middot;{" "}
                          {latestPost.readingTime} min read
                        </span>
                      </div>
                      <h3 className="mb-3 font-serif text-[1.32rem] leading-snug font-medium text-[#0A1A14]">
                        <Link
                          href={`/blog/${encodeURIComponent(latestPost.slug)}`}
                          className="text-inherit transition-colors hover:text-[#166534] hover:no-underline"
                        >
                          {latestPost.title}
                        </Link>
                      </h3>
                      <p className="text-[0.91rem] leading-relaxed text-[#4B5E56]">
                        {latestPost.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E9F0EC] pt-4">
                      <Link
                        href={`/blog/${encodeURIComponent(latestPost.slug)}`}
                        className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#166534] hover:underline"
                      >
                        <span>Read Essay</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/blog"
                        className="text-[0.84rem] font-medium text-[#4B5E56] hover:text-[#0A1A14]"
                      >
                        All posts
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* Band 5: Awards & Honors Split Gallery */}
      <section className="mx-auto w-full max-w-[1160px] px-5 py-14 sm:py-16 md:px-8">
        <Reveal>
          <div className="font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
            Recognition
          </div>
          <h2 className="font-serif text-[1.85rem] font-medium text-[#0A1A14]">
            Awards &amp; Honors
          </h2>
          <AwardsCarousel />
        </Reveal>
      </section>
    </div>
  );
}
