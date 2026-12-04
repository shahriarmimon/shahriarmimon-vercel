import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[760px] px-5 py-20">
      <div className="rounded-2xl border border-[#DCE4DF] bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mb-2 font-mono text-[0.8rem] tracking-widest text-[#166534] uppercase">
          404
        </div>
        <h1 className="mb-3 font-serif text-[2rem] font-medium text-[#0A1A14]">
          Page Not Found
        </h1>
        <p className="mb-6 text-[0.96rem] text-[#4B5E56]">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-[#091511] px-5 py-2.5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#166534] hover:no-underline"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
