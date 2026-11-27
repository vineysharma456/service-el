import type { Metadata } from "next";
import { Award, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { siteConfig } from "@/src/config/site";
import { stats } from "@/src/data/stats";
import { offices } from "@/src/data/offices";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import SectionHeading from "@/src/components/shared/SectionHeading";
import StatCard from "@/src/components/shared/StatCard";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "About Elevora Services",
  description:
    "Learn about Elevora Services — our story, mission, ethical counselling standards, leadership team, and global offices.",
  path: "/about/",
});

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity First",
    description:
      "We give honest, evidence-based assessments and never promise unrealistic visa outcomes.",
  },
  {
    icon: CheckCircle2,
    title: "Documentation Precision",
    description:
      "Every submission undergoes a multi-point checklist review so nothing is left to chance.",
  },
  {
    icon: Users,
    title: "Client-Centred Guidance",
    description:
      "Dedicated case advisors keep you updated through every stage from assessment to arrival.",
  },
  {
    icon: Award,
    title: "End-to-End Readiness",
    description:
      "From IELTS/PTE coaching to university admissions and PR filing, everything works under one roof.",
  },
];

const teamMembers = [
  { name: "TODO_ABOUT_LEAD_1", role: "Managing Director & Principal Advisor", exp: "12+ years" },
  { name: "TODO_ABOUT_LEAD_2", role: "Head of Skilled Migration (Canada & Australia)", exp: "9+ years" },
  { name: "TODO_ABOUT_LEAD_3", role: "Lead Study Abroad & Germany Counsellor", exp: "8+ years" },
  { name: "TODO_ABOUT_LEAD_4", role: "Head of Language & Test Coaching", exp: "10+ years" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Elevora Services"
        title="Guiding Global Ambitions With Clarity & Care"
        subtitle="We help skilled professionals, students, and families navigate international migration, work permits, and university admissions with confidence."
        crumbs={[{ name: "About Us", href: "/about/" }]}
        actions={
          <>
            <CTAButton href="/eligibility/" variant="primary">
              Check My Eligibility
            </CTAButton>
            <CTAButton
              href="/contact/"
              variant="outline"
              className="border-white/40 text-white hover:bg-white hover:text-brand-900"
            >
              Contact Our Team
            </CTAButton>
          </>
        }
      />

      {/* Our Story */}
      <section className="py-14 md:py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-600">
                Our Story
              </p>
              <h2 className="text-3xl font-bold text-brand-900 font-heading">
                Built on Ethical Counselling and Disciplined Execution
              </h2>
              <p className="text-muted leading-relaxed">
                {siteConfig.name} was founded to bring clarity and accountability to overseas career and immigration consulting. Too often, applicants face fragmented advice or opaque timelines. We built a structured advisory practice where every case starts with an objective profile audit.
              </p>
              <p className="text-muted leading-relaxed">
                Today, our team of {siteConfig.teamSize} advisors, documentation specialists, and test coaches supports clients targeting Canada, Australia, Germany, the United Kingdom, UAE, and Europe.
              </p>
              <p className="text-xs text-muted italic">
                Note: Placeholder company metrics ({siteConfig.foundingYear}, {siteConfig.teamSize}, {siteConfig.officeCount}) can be updated in src/config/site.ts.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="elora-card p-5">
                    <Icon className="h-6 w-6 text-accent-500 mb-3" aria-hidden="true" />
                    <h3 className="text-base font-bold text-brand-900 font-heading mb-1">
                      {v.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-14 md:py-18 bg-brand-900 text-white">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((s) => (
              <StatCard key={s.label} stat={s} />
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section id="team" className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <SectionHeading
            eyebrow="Leadership & Advisors"
            title="Meet Our Core Team"
            subtitle="Replace the placeholder profiles below with your leadership team bios."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="elora-card p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-900 text-white font-heading font-bold text-lg">
                  ES
                </div>
                <h3 className="text-base font-bold text-brand-900 font-heading">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-accent-600">
                  {member.role}
                </p>
                <p className="mt-2 text-xs text-muted">Experience: {member.exp}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section className="py-14 md:py-20 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Global Presence"
            title="Our Office Locations"
            subtitle="Visit an Elevora Services office or schedule an online video consultation from anywhere."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office) => (
              <div key={office.city} className="elora-card p-6">
                <h3 className="text-lg font-bold text-brand-900 font-heading">
                  {office.city}
                </h3>
                <p className="text-xs font-semibold text-accent-600 mb-3">
                  {office.country}
                </p>
                <p className="text-sm text-muted mb-3">{office.address}</p>
                <p className="text-xs text-ink">Phone: {office.phone}</p>
                <p className="text-xs text-ink">Email: {office.email}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
