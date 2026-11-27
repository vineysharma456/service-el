import type { Metadata } from "next";
import { BookOpen, CheckCircle2, GraduationCap } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { getServicesByCategory } from "@/src/data/services";
import { generalFaqs } from "@/src/data/faqs";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ServiceCard from "@/src/components/shared/ServiceCard";
import FAQAccordion from "@/src/components/shared/FAQAccordion";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "Study Abroad",
  description:
    "Explore study abroad opportunities, university admissions, and student visas for Canada, Germany, UK, and Australia with Elevora Services.",
  path: "/study/",
});

const audiences = [
  {
    title: "School Graduates",
    desc: "Undergraduate admissions, foundation tracks, and scholarship shortlisting.",
  },
  {
    title: "University Graduates",
    desc: "Master's and MBA programmes in STEM, business, healthcare, and design.",
  },
  {
    title: "Working Professionals",
    desc: "Executive programmes, postgraduate diplomas, and career-switch degrees.",
  },
  {
    title: "Parents & Sponsors",
    desc: "Transparent tuition planning, blocked account / GIC setup, and visa guidance.",
  },
];

export default function StudyPage() {
  const studyServices = getServicesByCategory("study");

  return (
    <>
      <PageHero
        badge="Study Abroad"
        title="Study at Leading Universities Worldwide"
        subtitle="From university shortlisting and SOP reviews to student visa filing and post-study work pathways, Elevora Services supports every step."
        crumbs={[{ name: "Study Abroad", href: "/study/" }]}
        actions={
          <>
            <CTAButton href="/eligibility/" variant="primary">
              Check Study Eligibility
            </CTAButton>
            <CTAButton
              href="/coaching/"
              variant="outline"
              className="border-white/40 text-white hover:bg-white hover:text-brand-900"
            >
              IELTS / PTE Coaching
            </CTAButton>
          </>
        }
      />

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {audiences.map((aud) => (
              <div key={aud.title} className="elora-card p-6">
                <GraduationCap className="h-6 w-6 text-brand-600 mb-3" aria-hidden="true" />
                <h2 className="text-lg font-bold text-brand-900 font-heading mb-1.5">
                  {aud.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed">{aud.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-18 bg-surface-alt">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-8">
            Student Visa Programmes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {studyServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 rounded-2xl bg-brand-900 text-white p-7">
              <BookOpen className="h-7 w-7 text-accent-500 mb-3" aria-hidden="true" />
              <h2 className="text-2xl font-bold font-heading mb-3">
                What Our Admissions Package Covers
              </h2>
              <ul className="space-y-2.5 text-sm text-white/85 mb-6">
                {[
                  "Country & university shortlisting aligned with budget",
                  "Statement of Purpose (SOP) and LOR structure review",
                  "Scholarship & education loan documentation checklist",
                  "Financial proof (GIC / Sperrkonto / OSHC) guidance",
                  "Mock visa interview preparation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <CTAButton href="/contact/" variant="primary" className="w-full">
                Book Free Study Counselling
              </CTAButton>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-brand-900 font-heading mb-5">
                Study Abroad FAQs
              </h2>
              <FAQAccordion faqs={generalFaqs.slice(0, 4)} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
