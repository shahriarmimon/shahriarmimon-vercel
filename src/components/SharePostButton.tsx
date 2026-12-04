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
      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-[0.76rem] font-medium text-white backdrop-blur-sm transition-colors hover:border-[#34D399]/60 hover:bg-white/15"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#34D399]" />
          <span className="text-[#34D399]">Link copied</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5 text-[#34D399]" />
          <span>Copy link</span>
        </>
      )}
    </button>
  );
}
