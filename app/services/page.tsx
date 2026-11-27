import React, { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ServicesCatalog from "@/src/components/shared/ServicesCatalog";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "All Visa & Immigration Services",
  description:
    "Explore Elevora Services' full range of migration, PR, work, study, business, and visit visa services across Canada, Australia, Germany, UK, UAE, and Europe.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Service Directory"
        title="Visa & Immigration Services"
        subtitle="Browse all permanent residency, skilled work, student visa, visitor, and business pathways supported by Elevora Services."
        crumbs={[{ name: "Services", href: "/services/" }]}
        actions={
          <CTAButton href="/eligibility/" variant="primary">
            Free Eligibility Check
          </CTAButton>
        }
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <Suspense
            fallback={
              <div className="text-sm text-muted">Loading service catalogue...</div>
            }
          >
            <ServicesCatalog />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
