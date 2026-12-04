"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export function SharePostButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard refusal */
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE6E1] bg-white px-3 py-1 font-mono text-[0.76rem] font-medium text-[#34453E] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#166534]" />
          <span className="text-[#166534]">Link copied</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" />
          <span>Copy link</span>
        </>
      )}
    </button>
  );
}
