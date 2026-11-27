import type { Metadata } from "next";
import { Briefcase, CheckCircle2, FileCheck2 } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { getServicesByCategory } from "@/src/data/services";
import { generalFaqs } from "@/src/data/faqs";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ServiceCard from "@/src/components/shared/ServiceCard";
import FAQAccordion from "@/src/components/shared/FAQAccordion";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "Work Abroad",
  description:
    "Explore skilled work visas, Germany Opportunity Card, UK Skilled Worker, Canada LMIA/PGWP, and UAE employment pathways with Elevora Services.",
  path: "/work/",
});

const careerSupport = [
  {
    title: "International Resume & ATS Formatting",
    desc: "Tailor your CV to European Europass, Canadian, UK, or Australian recruiter expectations.",
  },
  {
    title: "Credential & Qualification Recognition",
    desc: "Navigate Anabin, ZAB, WES ECA, or Australian Skills Assessments without costly delays.",
  },
  {
    title: "Compliant Work Permit Filing",
    desc: "Coordinate Certificate of Sponsorship, LMIA, EU Blue Card, or Chancenkarte dossiers.",
  },
];

export default function WorkPage() {
  const workServices = getServicesByCategory("work");

  return (
    <>
      <PageHero
        badge="Work Abroad"
        title="Build Your International Career"
        subtitle="Explore skilled worker permits, job-seeker visas, and post-study work routes across Europe, Canada, Australia, UK, and UAE."
        crumbs={[{ name: "Work Abroad", href: "/work/" }]}
        actions={
          <>
            <CTAButton href="/eligibility/" variant="primary">
              Check Work Eligibility
            </CTAButton>
            <CTAButton
              href="/contact/"
              variant="outline"
              className="border-white/40 text-white hover:bg-white hover:text-brand-900"
            >
              Talk to a Career Advisor
            </CTAButton>
          </>
        }
      />

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {careerSupport.map((item) => (
              <div key={item.title} className="elora-card p-6">
                <Briefcase className="h-6 w-6 text-accent-500 mb-3" aria-hidden="true" />
                <h2 className="text-lg font-bold text-brand-900 font-heading mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-18 bg-surface-alt">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-8">
            Work Visa &amp; Job-Seeker Pathways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 rounded-2xl border border-border bg-surface-alt p-7">
              <FileCheck2 className="h-7 w-7 text-brand-600 mb-3" aria-hidden="true" />
              <h2 className="text-xl font-bold text-brand-900 font-heading mb-3">
                Ethical Advisory Promise
              </h2>
              <ul className="space-y-2.5 text-sm text-ink mb-6">
                {[
                  "Transparent verification of employer sponsorship rules",
                  "No false job-offer promises or misleading timelines",
                  "Clear transition roadmaps from work permit to PR",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <CTAButton href="/contact/" variant="primary" className="w-full">
                Schedule Career Consultation
              </CTAButton>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-brand-900 font-heading mb-5">
                Work Visa FAQs
              </h2>
              <FAQAccordion faqs={generalFaqs.slice(2, 6)} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
