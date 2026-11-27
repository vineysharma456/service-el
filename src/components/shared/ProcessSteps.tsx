import React from "react";
import type { ProcessStep } from "@/src/types";

interface ProcessStepsProps {
  steps: ProcessStep[];
}

export default function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <ol className="relative space-y-6 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-px before:bg-border">
      {steps.map((item, idx) => (
        <li key={item.step} className="relative flex items-start gap-5 pl-1">
          <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-900 text-white text-sm font-bold font-heading shadow-sm">
            {idx + 1}
          </span>
          <div className="flex-1 rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-brand-900 font-heading">
              {item.step}
            </h3>
            <p className="mt-1 text-sm text-muted leading-relaxed">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
