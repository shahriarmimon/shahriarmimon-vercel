"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "pill" | "button";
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

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className={`inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-3 py-1.5 text-[0.82rem] font-medium text-[#34453E] transition-colors hover:border-[#166534]/45 hover:bg-[#F1F5F2] hover:text-[#10211A] ${className}`}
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
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#DFE6E1] bg-[#F1F5F2]/90 px-3 py-1.5 text-[0.8rem] font-medium text-[#34453E] transition-all hover:border-[#166534]/45 hover:bg-[#E7EEE9] hover:text-[#10211A] ${className}`}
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
