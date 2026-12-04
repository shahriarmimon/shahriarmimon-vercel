import type { ReactNode } from "react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  children,
}: PageBannerProps) {
  return (
    <section className="hero-mesh relative overflow-hidden border-b border-white/10 text-white">
      <div
        aria-hidden="true"
        className="microscopy-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 py-12 sm:py-14 md:px-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[0.72rem] tracking-wider text-[#34D399] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="font-serif text-[2.35rem] leading-[1.12] font-medium tracking-[-0.02em] text-white sm:text-[3rem]">
          {title}
        </h1>

        <p className="mt-3 max-w-[680px] text-[1rem] leading-relaxed text-[#B8CEC4]">
          {subtitle}
        </p>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
