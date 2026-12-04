import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shahriar Mannan Imon Talukder or request a copy of his Curriculum Vitae.",
};

export default function ContactPage() {
  return (
    <div>
      <h1 className="mb-6 border-b border-[#DFE6E1] pb-4 font-serif text-[2rem] font-semibold tracking-[-0.02em] text-[#10211A]">
        Contact
      </h1>

      <Reveal>
        <p className="mb-8 text-[1rem] leading-relaxed text-[#34453E]">
          Feel free to reach out regarding graduate research opportunities,
          academic collaborations, or general inquiries.
        </p>

        <div className="divide-y divide-[#DFE6E1] rounded-xl border border-[#DFE6E1] bg-white px-5 sm:px-6">
          <div className="py-5">
            <div className="mb-2 font-mono text-[0.74rem] font-semibold tracking-wider text-[#5C6F66] uppercase">
              Email
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-[0.96rem] font-medium text-[#10211A] hover:text-[#166534] hover:underline"
              >
                <img
                  src="/images/links/email.svg"
                  alt="Email"
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span className="break-all">{SITE_CONFIG.email}</span>
              </a>
              <CopyEmailButton email={SITE_CONFIG.email} variant="button" />
            </div>
          </div>

          <div className="py-5">
            <div className="mb-3 font-mono text-[0.74rem] font-semibold tracking-wider text-[#5C6F66] uppercase">
              Academic Profiles
            </div>
            <div className="flex flex-col items-start gap-3">
              <a
                href={SITE_CONFIG.scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-[#34453E] hover:text-[#1D4ED8] hover:underline"
              >
                <img
                  src="/images/links/google-scholar.svg"
                  alt="Google Scholar"
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span>Google Scholar</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>

              <a
                href={SITE_CONFIG.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-[#34453E] hover:text-[#166534] hover:underline"
              >
                <img
                  src="/images/links/orcid.svg"
                  alt="ORCID"
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span>ORCID ({SITE_CONFIG.orcidId})</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-[#34453E] hover:text-[#1D4ED8] hover:underline"
              >
                <img
                  src="/images/links/linkedin.svg"
                  alt="LinkedIn"
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span>LinkedIn ({SITE_CONFIG.linkedinHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 rounded-xl border border-[#DFE6E1] bg-[#F1F5F2]/80 p-6">
          <h2 className="mb-1.5 font-serif text-[1.25rem] font-semibold text-[#10211A]">
            Curriculum Vitae
          </h2>
          <p className="mb-4 text-[0.94rem] text-[#5C6F66]">
            My full Curriculum Vitae is available upon request.
          </p>
          <a
            href={SITE_CONFIG.cvMailto}
            className="inline-flex w-full items-center justify-center rounded-lg bg-[#10211A] px-5 py-2.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-[#166534] hover:no-underline sm:w-auto"
          >
            Request Full CV (Email)
          </a>
        </div>
      </Reveal>
    </div>
  );
}
