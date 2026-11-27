import type { Metadata } from "next";
import { CheckCircle2, Plane } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { getServicesByCategory } from "@/src/data/services";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ServiceCard from "@/src/components/shared/ServiceCard";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "Visit & Tourist Visas",
  description:
    "Apply for Canada TRV, Schengen, UK Standard Visitor, Australia Subclass 600, and UAE Tourist Visas with structured documentation support.",
  path: "/visit/",
});

export default function VisitPage() {
  const visitServices = getServicesByCategory("visit");

  return (
    <>
      <PageHero
        badge="Visit & Tourist Visas"
        title="Travel Worldwide With Complete Visa Preparation"
        subtitle="Whether visiting family, attending business conferences, or travelling for leisure, our documentation team prepares clear, credible embassy files."
        crumbs={[{ name: "Visit Visas", href: "/visit/" }]}
        actions={
          <CTAButton href="/contact/" variant="primary">
            Start Your Visit Visa
          </CTAButton>
        }
      />

      <section className="py-14 md:py-18 bg-surface-alt">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visitServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="max-w-3xl rounded-2xl border border-border bg-surface-alt p-8">
            <div className="flex items-center gap-2 text-accent-600 text-xs font-bold uppercase tracking-wider mb-2">
              <Plane className="h-4 w-4" aria-hidden="true" />
              <span>Visit Visa Checklist</span>
            </div>
            <h2 className="text-2xl font-bold text-brand-900 font-heading mb-4">
              How We Strengthen Visitor Applications
            </h2>
            <ul className="space-y-2.5 text-sm md:text-base text-ink mb-6">
              {[
                "Structured cover letters explaining trip purpose and itinerary",
                "Clear financial and home-country tie documentation review",
                "Travel medical insurance and appointment scheduling guidance",
                "Refusal analysis and re-application strategy for prior rejections",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-500 shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <CTAButton href="/contact/" variant="primary">
              Speak With a Visit Visa Specialist
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  );
}
