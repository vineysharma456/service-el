import React from "react";
import { Award, Compass, FileCheck2 } from "lucide-react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

const pillars = [
  {
    icon: Compass,
    title: "Ethical Counselling",
    description:
      "Honest eligibility evaluations with zero false guarantees. We only recommend pathways you genuinely qualify for.",
  },
  {
    icon: FileCheck2,
    title: "Disciplined Execution",
    description:
      "Checklist-driven documentation, verification, and deadline tracking to minimise errors and unnecessary delays.",
  },
  {
    icon: Award,
    title: "Clear Value & Transparency",
    description:
      "Upfront milestones, documented fee breakdowns, and dedicated case support from initial assessment to landing.",
  },
];

export default function TrustBanner() {
  return (
    <section className="py-16 md:py-22 bg-brand-900 text-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-500 mb-2.5">
              The Elevora Trust Standard
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-heading leading-tight">
              Process-Driven Advice You Can Rely On
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Every visa application affects a family&apos;s future. Our advisory framework combines compliance discipline with personalised guidance at every milestone.
            </p>
            <div className="mt-7">
              <CTAButton href="/contact/" variant="primary" size="lg">
                Book Free Consultation
              </CTAButton>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-heading mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
