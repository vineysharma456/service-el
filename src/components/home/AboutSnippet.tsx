import React from "react";
import Image from "next/image";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function AboutSnippet() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-border">
      <Container>
        <div className="rounded-3xl border border-border bg-surface-alt p-7 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border shadow-md aspect-[4/3]">
              <Image
                src="/images/landing/about-advisors.webp"
                alt="Elevora Services immigration and education advisory team"
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
