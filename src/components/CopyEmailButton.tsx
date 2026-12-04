"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "pill" | "button" | "dark";
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = "pill",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback ignored if clipboard blocked */
    }
  };

  if (variant === "dark") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        title="Copy email to clipboard"
        className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.82rem] font-medium text-white backdrop-blur-sm transition-all hover:border-[#34D399]/60 hover:bg-white/15 ${className}`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#34D399]" />
            <span className="text-[#34D399]">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#34D399]" />
            <span>Copy Email</span>
          </>
        )}
      </button>
    );
  }

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className={`inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4DF] bg-[#F4F7F5] px-3 py-1.5 text-[0.82rem] font-medium text-[#30433B] transition-colors hover:border-[#166534]/45 hover:bg-[#E9F0EC] hover:text-[#0A1A14] ${className}`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#166534]" />
            <span className="text-[#166534]">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy email address"
      title="Copy email to clipboard"
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#DCE4DF] bg-[#E9F0EC] px-3 py-1.5 text-[0.8rem] font-medium text-[#30433B] transition-all hover:border-[#166534]/45 hover:bg-[#DCE7E1] hover:text-[#0A1A14] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#166534]" />
          <span className="text-[#166534]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
