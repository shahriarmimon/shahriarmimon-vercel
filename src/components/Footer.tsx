import { SITE_CONFIG } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#DFE6E1] bg-[#FAFBF9]/80 py-8 text-[0.875rem] text-[#5C6F66]">
      <div className="mx-auto flex w-full max-w-[820px] flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:text-left md:px-6">
        <div className="font-mono text-[0.8rem] tracking-tight text-[#5C6F66]">
          &copy; 2026 {SITE_CONFIG.fullName}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#34453E] transition-colors hover:text-[#166534] hover:no-underline"
          >
            <img
              src="/images/links/email.svg"
              alt="Email"
              width={16}
              height={16}
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span>Email</span>
          </a>
          <a
            href={SITE_CONFIG.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#34453E] transition-colors hover:text-[#1D4ED8] hover:no-underline"
          >
            <img
              src="/images/links/google-scholar.svg"
              alt="Google Scholar"
              width={16}
              height={16}
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span>Google Scholar</span>
          </a>
          <a
            href={SITE_CONFIG.orcidUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#34453E] transition-colors hover:text-[#166534] hover:no-underline"
          >
            <img
              src="/images/links/orcid.svg"
              alt="ORCID"
              width={16}
              height={16}
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span>ORCID</span>
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#34453E] transition-colors hover:text-[#1D4ED8] hover:no-underline"
          >
            <img
              src="/images/links/linkedin.svg"
              alt="LinkedIn"
              width={16}
              height={16}
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
