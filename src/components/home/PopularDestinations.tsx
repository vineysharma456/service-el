import React from "react";
import Container from "@/src/components/shared/Container";
import SectionHeading from "@/src/components/shared/SectionHeading";
import CountryCard from "@/src/components/shared/CountryCard";
import CTAButton from "@/src/components/shared/CTAButton";
import { countries } from "@/src/data/countries";

export default function PopularDestinations() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Global Destinations"
          title="Popular Immigration & Study Destinations"
          subtitle="Explore PR, work permit, student visa, and visitor pathways across the world's top career destinations."
        />

        {/* Horizontal snap strip on mobile, responsive grid on md+ */}
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {countries.map((country) => (
            <div
              key={country.slug}
              className="w-[85vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <CountryCard country={country} maxLinks={6} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <CTAButton href="/destinations/" variant="outline">
            Compare All Destinations
          </CTAButton>
        </div>
      </Container>
    </section>
  );
}
