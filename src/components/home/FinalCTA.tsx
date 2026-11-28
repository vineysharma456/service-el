import React from "react";
import Image from "next/image";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function FinalCTA() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <div className="elora-hero-grid relative overflow-hidden rounded-3xl px-6 py-12 md:px-14 md:py-16 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-500 mb-3">
                Start Today
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white font-heading max-w-2xl">
                Take the First Step Toward Your Global Future
              </h2>
              <p className="mt-3 text-base md:text-lg text-white/85 max-w-xl">
                Speak with an Elevora Services advisor for an honest assessment of your visa, study, or career options.
              </p>
              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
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

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/20 shadow-lg aspect-[16/10]">
                <Image
                  src="/images/landing/hero-traveler.webp"
                  alt="Traveler at an international airport terminal ready for departure"
                  width={800}
                  height={500}
                  className="h-full w-full object-cover object-right"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
