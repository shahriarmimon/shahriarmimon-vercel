import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-xl border border-[#DFE6E1] bg-white p-8 text-center sm:p-12">
      <div className="mb-2 font-mono text-[0.8rem] tracking-widest text-[#166534] uppercase">
        404
      </div>
      <h1 className="mb-3 font-serif text-[1.8rem] font-semibold text-[#10211A]">
        Page Not Found
      </h1>
      <p className="mb-6 text-[0.95rem] text-[#5C6F66]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-lg bg-[#10211A] px-5 py-2.5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#166534] hover:no-underline"
      >
        Return Home
      </Link>
    </div>
  );
}
