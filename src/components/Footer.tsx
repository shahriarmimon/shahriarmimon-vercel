import { SITE_CONFIG } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#091511] py-10 text-[0.88rem] text-[#9BB3A9]">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:text-left md:px-8">
        <div>
          <div className="font-serif text-[1.05rem] font-medium text-white">
            {SITE_CONFIG.fullName}
          </div>
          <div className="mt-0.5 font-mono text-[0.76rem] text-[#7D998E]">
            &copy; 2026 &middot; Plant Stress Biophysics &amp; Crop Genetics
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[0.82rem] font-medium text-[#D6E5DF] transition-colors hover:border-[#34D399]/50 hover:bg-white/10 hover:text-white hover:no-underline"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white p-[2px]">
              <img
                src="/images/links/email.svg"
                alt="Email"
                width={12}
                height={12}
                className="h-3 w-3 shrink-0 object-contain"
              />
            </span>
            <span>Email</span>
          </a>
          <a
            href={SITE_CONFIG.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[0.82rem] font-medium text-[#D6E5DF] transition-colors hover:border-[#38BDF8]/50 hover:bg-white/10 hover:text-white hover:no-underline"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white p-[2px]">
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
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[0.82rem] font-medium text-[#D6E5DF] transition-colors hover:border-[#34D399]/50 hover:bg-white/10 hover:text-white hover:no-underline"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white p-[2px]">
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
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[0.82rem] font-medium text-[#D6E5DF] transition-colors hover:border-[#38BDF8]/50 hover:bg-white/10 hover:text-white hover:no-underline"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white p-[2px]">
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
      </div>
    </footer>
  );
}
