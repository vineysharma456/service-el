import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, FileText, MessageCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { siteConfig } from "@/src/config/site";
import { services, getServiceBySlug } from "@/src/data/services";
import { capitalise } from "@/src/lib/utils";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ProcessSteps from "@/src/components/shared/ProcessSteps";
import FAQAccordion from "@/src/components/shared/FAQAccordion";
import ServiceCard from "@/src/components/shared/ServiceCard";
import CTAButton from "@/src/components/shared/CTAButton";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  return buildMetadata({
    title: s ? s.title : "Service",
    description: s ? s.summary.slice(0, 158) : "Learn more about this service.",
    path: `/services/${slug}/`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);

  if (!s) {
    notFound();
  }

  const related = services
    .filter(
      (item) =>
        item.slug !== s.slug &&
        (item.countrySlug === s.countrySlug || item.category === s.category)
    )
    .slice(0, 3);

  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hi Elevora Services, I would like guidance on ${s.title}.`
  )}`;

  return (
    <>
      <PageHero
        badge={capitalise(s.category)}
        title={s.title}
        subtitle={s.summary}
        crumbs={[
          { name: "Services", href: "/services/" },
          { name: s.title, href: `/services/${s.slug}/` },
        ]}
        actions={
          <CTAButton
            href={
              s.countrySlug
                ? `/eligibility/?country=${s.countrySlug}`
                : "/eligibility/"
            }
            variant="primary"
          >
            Check My Eligibility
          </CTAButton>
        }
      />

      <section className="py-14 md:py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main details */}
            <div className="lg:col-span-8 space-y-12">
              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-bold text-brand-900 font-heading mb-4">
                  Key Benefits
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {s.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 rounded-xl bg-surface-alt border border-border p-4 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-accent-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div>
                <h2 className="text-2xl font-bold text-brand-900 font-heading mb-4">
                  Eligibility Criteria
                </h2>
                <ul className="space-y-2.5 rounded-2xl border border-border bg-white p-6">
                  {s.eligibility.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm md:text-base text-ink"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Documents */}
              <div>
                <h2 className="text-2xl font-bold text-brand-900 font-heading mb-4">
                  Typical Documents Required
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {s.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-alt p-3.5 text-sm text-ink"
                    >
                      <FileText
                        className="h-4 w-4 text-brand-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div>
                <h2 className="text-2xl font-bold text-brand-900 font-heading mb-5">
                  Step-by-Step Application Process
                </h2>
                <ProcessSteps steps={s.process} />
              </div>

              {/* FAQs */}
              {s.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-brand-900 font-heading mb-5">
                    Frequently Asked Questions
                  </h2>
                  <FAQAccordion faqs={s.faqs} />
                </div>
              )}
            </div>

            {/* Sticky side card */}
            <aside className="lg:col-span-4">
              <div className="elora-card p-6 sticky top-24 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent-600 mb-1">
                    Expert Guidance
                  </p>
                  <h3 className="text-xl font-bold text-brand-900 font-heading">
                    Talk to an Advisor
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">
                    Get a personalised checklist, timeline, and fee breakdown for{" "}
                    <strong>{s.title}</strong>.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <CTAButton href="/contact/" variant="primary" className="w-full">
                    Book Free Consultation
                  </CTAButton>
                  <CTAButton
                    href={
                      s.countrySlug
                        ? `/eligibility/?country=${s.countrySlug}`
                        : "/eligibility/"
                    }
                    variant="outline"
                    className="w-full"
                  >
                    Free Eligibility Check
                  </CTAButton>
                </div>

                <div className="pt-4 border-t border-border space-y-2.5 text-sm">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-2.5 text-brand-900 hover:text-accent-600 font-medium"
                  >
                    <Phone className="h-4 w-4 text-accent-500" aria-hidden="true" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-brand-900 hover:text-accent-600 font-medium"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                {s.countrySlug && (
                  <div className="pt-3 border-t border-border">
                    <Link
                      href={`/destinations/${s.countrySlug}/`}
                      className="text-xs font-semibold text-brand-600 hover:text-accent-600"
                    >
                      Explore all {s.countrySlug.toUpperCase()} visa options &rarr;
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-14 md:py-18 bg-surface-alt border-t border-border">
          <Container>
            <h2 className="text-2xl font-bold text-brand-900 font-heading mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
