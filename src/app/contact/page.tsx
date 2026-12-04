import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Reveal } from "@/components/Reveal";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shahriar Mannan Imon Talukder or request a copy of his Curriculum Vitae.",
};

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Collaborations & Inquiries"
        title="Contact"
        subtitle="Open to graduate research opportunities, plant biophysics collaborations, and academic inquiries."
      />

      <div className="mx-auto w-full max-w-[1160px] px-5 py-12 sm:py-14 md:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 7 cols: Email & Academic Profiles */}
            <div className="divide-y divide-[#DCE4DF] rounded-2xl border border-[#DCE4DF] bg-white px-6 shadow-[0_4px_18px_rgba(10,26,20,0.04)] sm:px-8 lg:col-span-7">
              <div className="py-6">
                <div className="mb-2 font-mono text-[0.74rem] font-semibold tracking-wider text-[#166534] uppercase">
                  Direct Email
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 text-[1rem] font-medium text-[#0A1A14] hover:text-[#166534] hover:underline"
                  >
                    <img
                      src="/images/links/email.svg"
                      alt="Email"
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 shrink-0 object-contain"
                    />
                    <span className="break-all">{SITE_CONFIG.email}</span>
                  </a>
                  <CopyEmailButton email={SITE_CONFIG.email} variant="button" />
                </div>
              </div>

              <div className="py-6">
                <div className="mb-3.5 font-mono text-[0.74rem] font-semibold tracking-wider text-[#166534] uppercase">
                  Academic Profiles
                </div>
                <div className="flex flex-col items-start gap-3.5">
                  <a
                    href={SITE_CONFIG.scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[0.96rem] font-medium text-[#30433B] hover:text-[#1D4ED8] hover:underline"
                  >
                    <img
                      src="/images/links/google-scholar.svg"
                      alt="Google Scholar"
                      width={17}
                      height={17}
                      className="h-4.5 w-4.5 shrink-0 object-contain"
                    />
                    <span>Google Scholar</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>

                  <a
                    href={SITE_CONFIG.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[0.96rem] font-medium text-[#30433B] hover:text-[#166534] hover:underline"
                  >
                    <img
                      src="/images/links/orcid.svg"
                      alt="ORCID"
                      width={17}
                      height={17}
                      className="h-4.5 w-4.5 shrink-0 object-contain"
                    />
                    <span>ORCID ({SITE_CONFIG.orcidId})</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>

                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[0.96rem] font-medium text-[#30433B] hover:text-[#1D4ED8] hover:underline"
                  >
                    <img
                      src="/images/links/linkedin.svg"
                      alt="LinkedIn"
                      width={17}
                      height={17}
                      className="h-4.5 w-4.5 shrink-0 object-contain"
                    />
                    <span>LinkedIn ({SITE_CONFIG.linkedinHandle})</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Dark Obsidian Curriculum Vitae Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#10B981]/30 bg-[#091511] p-6 text-white shadow-[0_18px_40px_rgba(9,21,17,0.22)] sm:p-8 lg:col-span-5">
              <div>
                <div className="mb-2 font-mono text-[0.72rem] font-semibold tracking-wider text-[#34D399] uppercase">
                  Academic Dossier
                </div>
                <h2 className="mb-2 font-serif text-[1.6rem] font-medium text-white">
                  Curriculum Vitae
                </h2>
                <p className="text-[0.94rem] leading-relaxed text-[#B8CEC4]">
                  My full academic Curriculum Vitae, including complete
                  coursework, laboratory methods, and reference details, is
                  available upon request.
                </p>
              </div>

              <a
                href={SITE_CONFIG.cvMailto}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-[0.92rem] font-semibold text-[#052016] shadow-[0_0_24px_rgba(16,185,129,0.28)] transition-all hover:bg-[#34D399] hover:no-underline"
              >
                <span>Request Full CV (Email)</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
