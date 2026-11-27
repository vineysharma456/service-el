import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceRef } from "@/src/types";
import { cn } from "@/src/lib/utils";

interface ServiceLinkListProps {
  links: ServiceRef[];
  columns?: 1 | 2;
  className?: string;
}

export default function ServiceLinkList({
  links,
  columns = 1,
  className,
}: ServiceLinkListProps) {
  return (
    <ul
      className={cn(
        "gap-x-4 gap-y-2",
        columns === 2 ? "grid grid-cols-1 sm:grid-cols-2" : "flex flex-col",
        className
      )}
    >
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-brand-900 hover:bg-surface-alt hover:text-accent-600 transition-colors"
          >
            <span className="truncate">{link.label}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-accent-500 group-hover:translate-x-0.5 transition-all"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
