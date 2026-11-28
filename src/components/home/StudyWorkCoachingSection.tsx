import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import Container from "@/src/components/shared/Container";
import SectionHeading from "@/src/components/shared/SectionHeading";
import CTAButton from "@/src/components/shared/CTAButton";
import { Badge } from "@/src/components/ui/badge";
import { coachingCourses } from "@/src/data/coaching";

const studyAudiences = [
  "School Students",
  "University Graduates",
  "Working Professionals",
  "Parents & Sponsors",
];

const workLinks = [
  { label: "Work in Europe & EU Blue Card", href: "/services/work-in-europe/" },
  { label: "Germany Opportunity Card (Chancenkarte)", href: "/services/germany-opportunity-card/" },
  { label: "Resume Writing & ATS Optimization", href: "/work/" },
  { label: "LinkedIn Profile Positioning", href: "/work/" },
  { label: "Why Choose Elevora Services", href: "/about/" },
];

export default function StudyWorkCoachingSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <SectionHeading
          eyebrow="End-to-End Pathways"
          title="Study, Work, and Test Preparation"
          subtitle="Structured support from university admissions and career positioning to achieving top language scores."
        />

        <div className="space-y-10">
          {/* Block 1: Study */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-border bg-surface-alt p-6 md:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Study Abroad</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-3">
                Get into top global universities with confidence
              </h3>
              <p className="text-muted leading-relaxed mb-5">
                From course shortlisting and scholarship guidance to statement-of-purpose reviews and student visa filing, we support learners at every academic stage.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {studyAudiences.map((aud) => (
                  <Badge key={aud} variant="secondary" className="bg-white">
                    {aud}
                  </Badge>
                ))}
              </div>
              <CTAButton href="/study/" variant="secondary">
                Explore Study Abroad
              </CTAButton>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-border shadow-sm aspect-[4/3]">
                <Image
                  src="/images/landing/study-abroad.webp"
                  alt="International university students walking across a sunlit campus"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-brand-900 text-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-500 mb-2">
                  Popular Study Destinations
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium">
                  {[
                    { label: "Canada DLI + PGWP", href: "/services/canada-student-visa/" },
                    { label: "Germany Tuition-Free", href: "/services/germany-student-visa/" },
                    { label: "UK Graduate Route", href: "/services/uk-student-visa/" },
                    { label: "Australia Subclass 500", href: "/services/australia-student-visa/" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-accent-500 shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Block 2: Work */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-border bg-white p-6 md:p-10 shadow-sm">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-border shadow-sm aspect-[4/3]">
                <Image
                  src="/images/landing/work-abroad.webp"
                  alt="Global professionals collaborating in an international office"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-surface-alt border border-border p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                  Career &amp; Work Pathways
                </p>
                <ul className="divide-y divide-border">
                  {workLinks.slice(0, 3).map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group flex items-center justify-between py-2.5 text-sm font-semibold text-brand-900 hover:text-accent-600 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowRight
                          className="h-4 w-4 text-muted group-hover:text-accent-500 group-hover:translate-x-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-600 mb-3">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Work Abroad</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-3">
                Build an international career with compliant visa pathways
              </h3>
              <p className="text-muted leading-relaxed mb-5">
                Whether you are targeting Germany&apos;s Opportunity Card, UK Skilled Worker sponsorship, UAE employment, or Canadian work permits, we align your CV, credentials, and visa documentation.
              </p>
              <ul className="space-y-2 mb-6">
                {workLinks.slice(3).map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-accent-600"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <CTAButton href="/work/" variant="primary">
                Explore Work Pathways
              </CTAButton>
            </div>
          </div>

          {/* Block 3: Coaching */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-border bg-surface-alt p-6 md:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Test &amp; Language Coaching</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-3">
                Score higher in IELTS, PTE, TOEFL, CELPIP &amp; German
              </h3>
              <p className="text-muted leading-relaxed mb-5">
                Language scores can add up to 160 CRS points or unlock German and Australian pathways. Train in small live cohorts or self-paced batches with personalised mock feedback.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {coachingCourses.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/coaching/#${course.slug}`}
                    className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-900 hover:border-accent-500 hover:text-accent-600 transition-colors"
                  >
                    {course.name}
                  </Link>
                ))}
              </div>
              <CTAButton href="/coaching/" variant="primary">
                Register for Free Demo
              </CTAButton>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-border shadow-sm aspect-[16/10]">
                <Image
                  src="/images/landing/coaching-prep.webp"
                  alt="Students preparing for IELTS and PTE exams with an Elevora Services coach"
                  width={800}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { stat: "8 Weeks", label: "Structured Live Batches" },
                  { stat: "1-on-1", label: "Writing & Speaking Review" },
                  { stat: "A1–C1", label: "CEFR German Tracks" },
                  { stat: "Mock Lab", label: "Timed Exam Simulations" },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-2xl border border-border bg-white p-4 text-center shadow-xs"
                  >
                    <p className="text-lg font-bold text-accent-600 font-heading">
                      {box.stat}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-muted">
                      {box.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
