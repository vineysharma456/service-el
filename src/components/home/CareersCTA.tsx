import React from "react";
import Image from "next/image";
import { Users } from "lucide-react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function CareersCTA() {
  return (
    <section className="py-12 md:py-16 bg-surface-alt border-t border-border">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 rounded-2xl border border-border bg-white p-6 md:p-8 shadow-sm">
          <div className="md:col-span-4 overflow-hidden rounded-xl border border-border aspect-[16/10]">
            <Image
              src="/images/landing/work-abroad.webp"
              alt="Elevora Services advisory team collaborating"
              width={640}
              height={400}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="md:col-span-5 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand-600">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-brand-900 font-heading">
                Join our team of immigration &amp; education experts
              </h2>
              <p className="mt-1 text-sm md:text-base text-muted">
                Passionate about global mobility, documentation excellence, or IELTS coaching? Connect with our hiring team.
              </p>
            </div>
          </div>
          <div className="md:col-span-3 md:text-right">
            <CTAButton href="/contact/" variant="outline" className="shrink-0">
              Explore Careers
            </CTAButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
