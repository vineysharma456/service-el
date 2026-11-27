import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/src/types";
import { Badge } from "@/src/components/ui/badge";
import { capitalise } from "@/src/lib/utils";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="elora-card flex flex-col p-6 h-full">
      <div className="flex items-center justify-between gap-2 mb-3">
        <Badge variant="accent">{capitalise(service.category)}</Badge>
        {service.countrySlug && (
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            {service.countrySlug === "uk" || service.countrySlug === "uae"
              ? service.countrySlug.toUpperCase()
              : capitalise(service.countrySlug)}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-brand-900 font-heading mb-2">
        <Link
          href={`/services/${service.slug}/`}
          className="hover:text-accent-600 transition-colors"
        >
          {service.title}
        </Link>
      </h3>

      <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-4">
        {service.summary}
      </p>

      {service.benefits[0] && (
        <p className="text-xs text-brand-900/80 bg-surface-alt rounded-lg px-3 py-2 mb-4">
          ✓ {service.benefits[0]}
        </p>
      )}

      <div className="mt-auto pt-3 border-t border-border">
        <Link
          href={`/services/${service.slug}/`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-accent-600 transition-colors"
        >
          <span>View visa details</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
