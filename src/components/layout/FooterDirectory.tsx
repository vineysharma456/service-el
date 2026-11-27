"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { services } from "@/src/data/services";
import { cn } from "@/src/lib/utils";

type CategoryRow = {
  label: string;
  links: { label: string; href: string }[];
};

function buildRows(): CategoryRow[] {
  const migrate = services.filter((s) => s.category === "migrate").map((s) => ({
    label: s.title,
    href: `/services/${s.slug}/`,
  }));
  const work = services.filter((s) => s.category === "work").map((s) => ({
    label: s.title,
    href: `/services/${s.slug}/`,
  }));
  const study = services.filter((s) => s.category === "study").map((s) => ({
    label: s.title,
    href: `/services/${s.slug}/`,
  }));
  const visit = services.filter((s) => s.category === "visit").map((s) => ({
    label: s.title,
    href: `/services/${s.slug}/`,
  }));

  return [
    { label: "PR / Migrate:", links: migrate },
    { label: "Work Visas:", links: work },
    { label: "Student Visas:", links: study },
    { label: "Visit Visas:", links: visit },
    {
      label: "Coaching:",
      links: [
        { label: "IELTS Coaching", href: "/coaching/" },
        { label: "PTE Coaching", href: "/coaching/" },
        { label: "TOEFL Coaching", href: "/coaching/" },
        { label: "CELPIP Coaching", href: "/coaching/" },
        { label: "German Language", href: "/coaching/" },
      ],
    },
  ];
}

export default function FooterDirectory() {
  const [expanded, setExpanded] = useState(false);
  const rows = buildRows();

  return (
    <div className="border-t border-white/10 py-8">
      <button
        onClick={() => setExpanded((p) => !p)}
        className="flex w-full items-center justify-between text-sm font-semibold text-white/80 hover:text-white mb-4 md:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
        aria-expanded={expanded}
      >
        <span>Quick Service Links</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200 md:hidden",
            expanded && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <div className={cn("space-y-3", !expanded && "hidden md:block")}>
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-baseline gap-x-1 gap-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-white/50 mr-1 shrink-0">
              {row.label}
            </span>
            {row.links.map((link, i) => (
              <span key={link.href + link.label} className="flex items-center">
                <Link
                  href={link.href}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
                {i < row.links.length - 1 && (
                  <span className="mx-1 text-white/30" aria-hidden="true">|</span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
