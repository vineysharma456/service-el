import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, HelpCircle, Plane, Stamp } from "lucide-react";
import Container from "@/src/components/shared/Container";
import SectionHeading from "@/src/components/shared/SectionHeading";

const intents = [
  {
    title: "Study Abroad",
    description: "Admissions, SOP review, and student visas for top global universities.",
    href: "/study/",
    icon: GraduationCap,
    accent: "bg-blue-50 text-brand-600",
  },
  {
    title: "Migrate / PR",
    description: "Points-based permanent residency for Canada, Australia, Germany & UAE.",
    href: "/services/?cat=migrate",
    icon: Stamp,
    accent: "bg-orange-50 text-accent-600",
  },
  {
    title: "Work Abroad",
    description: "Skilled worker visas, Opportunity Card, EU Blue Card & LMIA guidance.",
    href: "/work/",
    icon: Briefcase,
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Visit & Tourist",
    description: "Schengen, Canada, UK, Australia, and UAE short-stay visitor visas.",
    href: "/visit/",
    icon: Plane,
    accent: "bg-indigo-50 text-indigo-700",
  },
];

export default function IntentTiles() {
  return (
    <section className="py-14 md:py-20 bg-surface-alt">
      <Container>
        <SectionHeading
          eyebrow="Explore Our Services"
          title="What can we do for you today?"
          subtitle="Choose your global goal below and discover structured, ethical pathways built around your profile."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {intents.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="elora-card group flex flex-col p-6"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${item.accent}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-brand-900 font-heading mb-1.5 group-hover:text-accent-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {item.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:text-accent-600">
                  <span>Explore</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}

          {/* Fifth tile: Free counselling */}
          <Link
            href="/contact/"
            className="group flex flex-col rounded-2xl bg-brand-900 p-6 text-white shadow-md hover:bg-brand-800 transition-all hover:-translate-y-0.5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-white">
              <HelpCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading mb-1.5">
              Don&apos;t know what to do?
            </h3>
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              Get free 1-on-1 counselling from an experienced advisor to map your options.
            </p>
            <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent-500">
              <span>Get free counselling</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
