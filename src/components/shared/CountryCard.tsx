import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Country } from "@/src/types";
import ServiceLinkList from "./ServiceLinkList";
import ImageWithFallback from "./ImageWithFallback";

interface CountryCardProps {
  country: Country;
  maxLinks?: number;
}

export default function CountryCard({ country, maxLinks = 6 }: CountryCardProps) {
  return (
    <article className="elora-card flex flex-col overflow-hidden h-full">
      <Link
        href={`/destinations/${country.slug}/`}
        className="group relative block aspect-[16/9] w-full overflow-hidden bg-brand-900"
      >
        <ImageWithFallback
          src={country.image}
          alt={`${country.name} immigration and visa services`}
          width={640}
          height={360}
          fallbackBadge={country.flagEmoji}
          fallbackLabel={country.name}
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-brand-900/20 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            {country.flagEmoji && <span aria-hidden="true">{country.flagEmoji}</span>}
            <span>{country.name}</span>
          </h3>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm group-hover:bg-accent-500 transition-colors">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-muted mb-3">{country.tagline}</p>
        <ServiceLinkList links={country.services.slice(0, maxLinks)} />
        <div className="mt-auto pt-4 border-t border-border">
          <Link
            href={`/destinations/${country.slug}/`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-accent-600 transition-colors"
          >
            <span>Explore {country.name}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
