import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import { testimonials } from "@/src/data/testimonials";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import TestimonialCard from "@/src/components/shared/TestimonialCard";
import CTAButton from "@/src/components/shared/CTAButton";

export const metadata: Metadata = buildMetadata({
  title: "Client Testimonials & Success Stories",
  description:
    "Read verified client stories and visa success reviews across Canada Express Entry, Australia PR, Germany Opportunity Card, UK, and UAE.",
  path: "/testimonials/",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        badge="Success Stories"
        title="Client Testimonials & Reviews"
        subtitle="Discover how Elevora Services has helped skilled professionals, healthcare workers, students, and families achieve their international goals."
        crumbs={[{ name: "Testimonials", href: "/testimonials/" }]}
        actions={
          <CTAButton href="/eligibility/" variant="primary">
            Start Your Own Journey
          </CTAButton>
        }
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-muted">
            Placeholder testimonials shown above — replace with verified client stories and permissions before launch (TODO_PROOF).
          </p>
        </Container>
      </section>
    </>
  );
}
