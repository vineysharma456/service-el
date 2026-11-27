import type { Metadata } from "next";
import { BookOpen, Calendar, CheckCircle2, Monitor } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { coachingCourses } from "@/src/data/coaching";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";
import { Badge } from "@/src/components/ui/badge";

export const metadata: Metadata = buildMetadata({
  title: "IELTS, PTE, TOEFL & German Language Coaching",
  description:
    "Prepare for IELTS, PTE, TOEFL iBT, CELPIP, OET, Duolingo, and German A1–C1 with experienced coaches, mock exams, and flexible live batches.",
  path: "/coaching/",
});

export default function CoachingPage() {
  return (
    <>
      <PageHero
        badge="Test & Language Coaching"
        title="Achieve Your Target Language Score"
        subtitle="Live online and classroom coaching for IELTS, PTE, TOEFL, CELPIP, OET, Duolingo, and German (A1–C1)."
        crumbs={[{ name: "Coaching", href: "/coaching/" }]}
        actions={
          <CTAButton href="/contact/" variant="primary">
            Register for a Free Demo Class
          </CTAButton>
        }
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coachingCourses.map((course) => (
              <article
                key={course.slug}
                id={course.slug}
                className="elora-card p-6 md:p-7 flex flex-col scroll-mt-24"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <Badge variant="blue" className="mb-2">
                      {course.mode}
                    </Badge>
                    <h2 className="text-2xl font-bold text-brand-900 font-heading">
                      {course.name}
                    </h2>
                    <p className="text-xs font-medium text-muted">
                      {course.fullName}
                    </p>
                  </div>
                  <BookOpen className="h-6 w-6 text-accent-500 shrink-0" aria-hidden="true" />
                </div>

                <p className="text-sm text-ink leading-relaxed mb-4">
                  {course.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle2
                        className="h-4 w-4 text-accent-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                    {course.schedule}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-brand-900">
                    <Monitor className="h-3.5 w-3.5 text-accent-500" aria-hidden="true" />
                    Free demo available
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-brand-900 text-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold font-heading">
                Want to test a class before enrolling?
              </h2>
              <p className="mt-1 text-white/80 text-sm md:text-base">
                Join a complimentary diagnostic session and receive a personalised study plan.
              </p>
            </div>
            <CTAButton href="/contact/" variant="primary" size="lg" className="shrink-0">
              Book Free Demo
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  );
}
