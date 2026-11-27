import Link from "next/link";
import { Compass } from "lucide-react";
import Container from "@/src/components/shared/Container";
import CTAButton from "@/src/components/shared/CTAButton";

export default function NotFound() {
  return (
    <section className="py-20 md:py-28 bg-surface-alt">
      <Container>
        <div className="max-w-xl mx-auto text-center rounded-3xl border border-border bg-white p-8 md:p-12 shadow-sm">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-50 text-accent-600">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent-600 mb-2">
            Error 404
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-brand-900 font-heading mb-3">
            Page Not Found
          </h1>
          <p className="text-muted text-sm md:text-base leading-relaxed mb-8">
            The page you are looking for may have moved or does not exist. Explore our destinations, services, or return home.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <CTAButton href="/" variant="primary">
              Back to Home
            </CTAButton>
            <Link
              href="/contact/"
              className="inline-flex h-11 items-center justify-center rounded-full border-2 border-brand-900 px-6 text-sm font-semibold text-brand-900 hover:bg-brand-900 hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
