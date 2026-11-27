import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import { siteConfig } from "@/src/config/site";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Refund Policy",
  description: `Refund Policy for ${siteConfig.name} consultancy and coaching services.`,
  path: "/refund-policy/",
});

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero
        badge="Legal (Draft — To Be Reviewed)"
        title="Refund Policy"
        subtitle="Placeholder refund policy text — to be reviewed and finalised by Elevora Services before launch (TODO_LEGAL)."
        crumbs={[{ name: "Refund Policy", href: "/refund-policy/" }]}
      />

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="max-w-3xl elora-prose">
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Placeholder Notice (TODO_LEGAL):</strong> This document is template copy and must be reviewed by the business before publishing.
            </p>
            <h2>1. Free Initial Enquiries</h2>
            <p>
              Submitting a Contact Us or Free Eligibility Check enquiry on {siteConfig.name} is completely free of charge.
            </p>
            <h2>2. Retainer &amp; Coaching Refunds</h2>
            <p>
              Any paid consultancy retainers or coaching enrolments are governed by the milestone and refund terms specified in your signed client agreement. Third-party government, embassy, language test, or credential assessment fees are non-refundable.
            </p>
            <h2>3. Questions</h2>
            <p>
              For billing or refund enquiries, reach out to {siteConfig.email}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
