import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import EligibilityClient from "@/src/components/shared/EligibilityClient";

export const metadata: Metadata = buildMetadata({
  title: "Free Eligibility Check",
  description:
    "Check your eligibility for Canada, Australia, Germany, UK, UAE, and Europe visas with our free assessment and indicative readiness calculator.",
  path: "/eligibility/",
});

export default function EligibilityPage() {
  return (
    <>
      <PageHero
        badge="Free Assessment"
        title="Check Your Immigration & Visa Eligibility"
        subtitle="Share a few details about your education, experience, and target country to receive a free counsellor evaluation within 24 hours."
        crumbs={[{ name: "Free Eligibility Check", href: "/eligibility/" }]}
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 elora-card p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-brand-900 font-heading mb-2">
                Profile Evaluation Form
              </h2>
              <p className="text-sm text-muted mb-6">
                Complete the fields below to view your indicative readiness score and request a personalised pathway report.
              </p>
              <Suspense
                fallback={
                  <div className="text-sm text-muted">Loading eligibility form...</div>
                }
              >
                <EligibilityClient />
              </Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="elora-card p-6">
                <div className="flex items-center gap-2 text-accent-600 text-xs font-bold uppercase tracking-wider mb-2">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>What You Receive</span>
                </div>
                <h3 className="text-lg font-bold text-brand-900 font-heading mb-3">
                  Your Free Report Includes
                </h3>
                <ul className="space-y-2.5 text-sm text-ink">
                  {[
                    "Country & visa subclass matching based on your profile",
                    "Indicative points breakdown (CRS / SkillSelect / Chancenkarte)",
                    "Target IELTS / PTE / German score recommendations",
                    "Clear timeline and document readiness checklist",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="h-4 w-4 text-accent-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
