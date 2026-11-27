import React from "react";
import Link from "next/link";
import { ArrowRight, CheckSquare } from "lucide-react";
import Container from "@/src/components/shared/Container";
import { countries } from "@/src/data/countries";

export default function EligibilityStrip() {
  return (
    <section className="py-12 md:py-16 bg-accent-50 border-y border-accent-500/15">
      <Container>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-600 mb-2">
              <CheckSquare className="h-4 w-4" aria-hidden="true" />
              <span>Instant Profile Check</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading">
              Check your eligibility instantly
            </h2>
            <p className="mt-1.5 text-sm md:text-base text-muted">
              Select your preferred destination to calculate indicative readiness and request a free counsellor evaluation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/eligibility/?country=${country.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-900 shadow-xs hover:border-accent-500 hover:text-accent-600 transition-colors"
              >
                {country.flagEmoji && (
                  <span aria-hidden="true">{country.flagEmoji}</span>
                )}
                <span>{country.name}</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
