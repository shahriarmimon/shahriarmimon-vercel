import React from "react";
import type { TextRun } from "@/data/profile";

export function RichText({ runs }: { runs: TextRun[] }) {
  return (
    <>
      {runs.map((run, idx) => {
        if (run.italic && run.bold) {
          return (
            <strong key={idx} className="font-semibold text-[#10211A]">
              <em>{run.text}</em>
            </strong>
          );
        }
        if (run.italic) {
          return <em key={idx}>{run.text}</em>;
        }
        if (run.bold) {
          return (
            <strong key={idx} className="font-semibold text-[#10211A]">
              {run.text}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{run.text}</React.Fragment>;
      })}
    </>
  );
}
