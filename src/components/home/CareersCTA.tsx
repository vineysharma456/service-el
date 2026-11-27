import React from "react";
import { Users } from "lucide-react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function CareersCTA() {
  return (
    <section className="py-12 md:py-16 bg-surface-alt border-t border-border">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl border border-border bg-white p-7 md:p-10 shadow-sm">
          <div className="flex items-start gap-4">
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
          <CTAButton href="/contact/" variant="outline" className="shrink-0">
            Explore Careers
          </CTAButton>
        </div>
      </Container>
    </section>
  );
}
