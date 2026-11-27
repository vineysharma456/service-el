import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { countries, getCountryBySlug } from "@/src/data/countries";
import { getServicesByCountry } from "@/src/data/services";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ServiceCard from "@/src/components/shared/ServiceCard";
import ServiceLinkList from "@/src/components/shared/ServiceLinkList";
import ProcessSteps from "@/src/components/shared/ProcessSteps";
import FAQAccordion from "@/src/components/shared/FAQAccordion";
import CTAButton from "@/src/components/shared/CTAButton";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const c = getCountryBySlug(country);
  return buildMetadata({
    title: c ? `${c.name} Immigration & Visa Services` : "Destination",
    description: c ? c.tagline : "Explore immigration and visa options.",
    path: `/destinations/${country}/`,
  });
}

export default async function CountryPage({ params }: Props) {
  const { country } = await params;
  const c = getCountryBySlug(country);

  if (!c) {
    notFound();
  }

  const countryServices = getServicesByCountry(c.slug);
  const genericProcess = [
    {
      step: "Profile & Pathway Evaluation",
      description: `Assess your age, education, experience, and language scores against ${c.name} visa rules.`,
    },
    {
      step: "Document Verification & Credentials",
      description:
        "Prepare attested transcripts, skills assessments, employment references, and financial proof.",
    },
    {
      step: "Application Filing & Biometrics",
      description:
        "Submit a compliant online or embassy application and complete medical and biometric steps.",
    },
    {
      step: "Approval & Pre-Departure Briefing",
      description:
        "Receive your visa decision and plan accommodation, banking, and arrival settlement.",
    },
  ];

  return (
    <>
      <PageHero
        badge="Destination Guide"
        title={`${c.flagEmoji ? `${c.flagEmoji} ` : ""}${c.name} Visas & Immigration`}
        subtitle={c.tagline}
        crumbs={[
          { name: "Destinations", href: "/destinations/" },
          { name: c.name, href: `/destinations/${c.slug}/` },
        ]}
        actions={
          <>
            <CTAButton href={`/eligibility/?country=${c.slug}`} variant="primary">
              Check {c.name} Eligibility
            </CTAButton>
            <CTAButton
              href="/contact/"
              variant="outline"
              className="border-white/40 text-white hover:bg-white hover:text-brand-900"
            >
              Talk to an Advisor
            </CTAButton>
          </>
        }
      />

      {/* Overview & Highlights */}
      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading">
                Why Choose {c.name}?
              </h2>
              {c.overview.split("\n\n").map((para, i) => (
                <p key={i} className="text-muted leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="pt-4">
                <h3 className="text-lg font-bold text-brand-900 font-heading mb-3">
                  Key Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {c.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 rounded-xl bg-surface-alt p-3.5 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-accent-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="elora-card p-6 sticky top-24">
                <h3 className="text-lg font-bold text-brand-900 font-heading mb-3">
                  {c.name} Visa Pathways
                </h3>
                <ServiceLinkList links={c.services} />
                <div className="mt-6 pt-5 border-t border-border">
                  <CTAButton
                    href={`/eligibility/?country=${c.slug}`}
                    variant="primary"
                    className="w-full"
                  >
                    Assess My {c.name} Eligibility
                  </CTAButton>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Services grid */}
      {countryServices.length > 0 && (
        <section className="py-14 md:py-18 bg-surface-alt">
          <Container>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-8">
              Featured {c.name} Programmes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {countryServices.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Process */}
      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-6">
              How Elevora Services Supports Your {c.name} Move
            </h2>
            <ProcessSteps steps={genericProcess} />
          </div>
        </Container>
      </section>

      {/* FAQs */}
      {c.faqs.length > 0 && (
        <section className="py-14 md:py-18 bg-surface-alt">
          <Container>
            <div className="max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-900 font-heading mb-6">
                {c.name} Immigration FAQs
              </h2>
              <FAQAccordion faqs={c.faqs} />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
