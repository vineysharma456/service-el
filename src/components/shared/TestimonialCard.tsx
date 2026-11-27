import React from "react";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/src/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="elora-card flex flex-col justify-between p-6 h-full">
      <div>
        <Quote className="h-7 w-7 text-accent-500/60 mb-3" aria-hidden="true" />
        <blockquote className="text-sm md:text-base text-ink leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 flex items-center gap-3 pt-4 border-t border-border">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900 text-white text-sm font-bold font-heading"
        >
          {getInitials(testimonial.name)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-brand-900 truncate">
            {testimonial.name}
          </p>
          <p className="text-xs text-muted truncate">
            {[testimonial.role, testimonial.country].filter(Boolean).join(" · ")}
          </p>
        </div>
      </footer>
    </article>
  );
}
