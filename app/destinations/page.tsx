import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import { countries } from "@/src/data/countries";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import CountryCard from "@/src/components/shared/CountryCard";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "All Destinations",
  description:
    "Explore immigration, work, study, and visit visa opportunities in Canada, Australia, Germany, UK, UAE, and Europe with Elevora Services.",
  path: "/destinations/",
});

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        badge="Global Destinations"
        title="Explore Immigration & Career Destinations"
        subtitle="Compare permanent residency, work permits, and university study pathways across six sought-after destinations."
        crumbs={[{ name: "Destinations", href: "/destinations/" }]}
        actions={
          <CTAButton href="/eligibility/" variant="primary">
            Free Eligibility Check
          </CTAButton>
        }
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country) => (
              <CountryCard key={country.slug} country={country} maxLinks={8} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
