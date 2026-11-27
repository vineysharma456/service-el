import React from "react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function FinalCTA() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <div className="elora-hero-grid rounded-3xl px-6 py-12 md:px-14 md:py-16 text-center text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-500 mb-3">
            Start Today
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-heading max-w-2xl mx-auto">
            Take the First Step Toward Your Global Future
          </h2>
          <p className="mt-3 text-base md:text-lg text-white/85 max-w-xl mx-auto">
            Speak with an Elevora Services advisor for an honest assessment of your visa, study, or career options.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CTAButton href="/contact/" variant="primary" size="lg">
              Speak With an Advisor
            </CTAButton>
            <CTAButton
              href="/eligibility/"
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white hover:text-brand-900"
            >
              Free Eligibility Check
            </CTAButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
