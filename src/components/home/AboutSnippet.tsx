import React from "react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function AboutSnippet() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-border">
      <Container>
        <div className="max-w-4xl mx-auto rounded-3xl border border-border bg-surface-alt p-8 md:p-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-600 mb-2.5">
            About Elevora Services
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-4">
            Why Choose Elevora Services for Your Global Move?
          </h2>
          <p className="text-muted text-base md:text-lg leading-relaxed mb-4">
            Relocating for a career, higher education, or permanent residency is one of the biggest decisions you will ever make. At Elevora Services, we replace confusing checklists and guesswork with transparent eligibility reviews, accurate filing, and dedicated counsellor support.
          </p>
          <p className="text-muted text-sm md:text-base leading-relaxed mb-7">
            Whether you are preparing your IELTS score, evaluating Express Entry CRS points, or applying for Germany&apos;s Opportunity Card, our team walks with you from first assessment to arrival.
          </p>
          <CTAButton href="/about/" variant="secondary">
            Learn More About Us
          </CTAButton>
        </div>
      </Container>
    </section>
  );
}
