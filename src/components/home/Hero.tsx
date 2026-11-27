import React from "react";
import Link from "next/link";
import { CheckCircle2, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";
import { Badge } from "@/src/components/ui/badge";
import { siteConfig } from "@/src/config/site";

const quickHighlights = [
  { label: "Canada Express Entry & PNP", href: "/services/canada-pr/" },
  { label: "Germany Opportunity Card", href: "/services/germany-opportunity-card/" },
  { label: "Australia Skilled PR", href: "/services/australia-pr/" },
  { label: "UK Skilled & Study Visas", href: "/destinations/uk/" },
];

export default function Hero() {
  return (
    <section className="elora-hero-grid text-white py-14 md:py-22 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-7">
            <Badge
              variant="accent"
              className="mb-5 bg-white/10 text-white border-white/20 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent-500" aria-hidden="true" />
              <span>Trusted Overseas Careers &amp; Immigration Guidance</span>
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white font-heading leading-[1.1] tracking-tight">
              Your Global Career &amp;{" "}
              <span className="text-accent-500">Migration</span> Journey Starts Here
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <CTAButton href="/eligibility/" variant="primary" size="lg">
                Check My Eligibility
              </CTAButton>
              <CTAButton
                href="/contact/"
                variant="outline"
                size="lg"
                showArrow={false}
                className="border-white/40 text-white hover:bg-white hover:text-brand-900"
              >
                Talk to an Expert
              </CTAButton>
            </div>

            {/* Trust chips */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-white/80">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent-500" aria-hidden="true" />
                <span>Ethical &amp; transparent counselling</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent-500" aria-hidden="true" />
                <span>
                  {siteConfig.successfulApplicants.startsWith("TODO_")
                    ? "10,000+"
                    : siteConfig.successfulApplicants}{" "}
                  successful applicants
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-accent-500" aria-hidden="true" />
                <span>6+ major global destinations</span>
              </span>
            </div>
          </div>

          {/* Right column: compact pathway navigator card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 sm:p-7 backdrop-blur-md shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-500 mb-2">
                2026 Pathway Explorer
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-heading mb-2">
                Popular Visa Programmes
              </h2>
              <p className="text-sm text-white/75 mb-5">
                Explore high-demand migration, work, and study pathways tailored to your profile.
              </p>

              <ul className="space-y-2.5">
                {quickHighlights.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <span className="text-accent-500" aria-hidden="true">
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/75">
                <span>Not sure where you qualify?</span>
                <Link
                  href="/eligibility/"
                  className="font-semibold text-accent-500 hover:underline"
                >
                  Free assessment &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
