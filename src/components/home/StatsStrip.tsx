import React from "react";
import Container from "@/src/components/shared/Container";
import SectionHeading from "@/src/components/shared/SectionHeading";
import StatCard from "@/src/components/shared/StatCard";
import { stats } from "@/src/data/stats";

export default function StatsStrip() {
  return (
    <section className="py-16 md:py-20 bg-brand-900 text-white">
      <Container>
        <SectionHeading
          eyebrow="Track Record"
          title="Trusted by Global Applicants"
          subtitle="Indicative milestones across migration, study-abroad, and test coaching."
          light
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
