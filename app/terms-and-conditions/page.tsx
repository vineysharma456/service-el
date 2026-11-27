import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import { siteConfig } from "@/src/config/site";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions governing the use of ${siteConfig.name} website and advisory information.`,
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        badge="Legal (Draft — To Be Reviewed)"
        title="Terms & Conditions"
        subtitle="Placeholder terms text — to be reviewed and finalised by Elevora Services before launch (TODO_LEGAL)."
        crumbs={[{ name: "Terms & Conditions", href: "/terms-and-conditions/" }]}
      />

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="max-w-3xl elora-prose">
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Placeholder Notice (TODO_LEGAL):</strong> This document is template copy and must be reviewed by the business before publishing.
            </p>
            <h2>1. Informational Purpose</h2>
            <p>
              Information published on {siteConfig.name} — including indicative eligibility scores, visa timelines, and blog guides — is provided for general informational purposes and does not constitute formal legal advice.
            </p>
            <h2>2. No Visa Guarantee</h2>
            <p>
              Final visa decisions rest exclusively with the relevant government immigration authority or embassy. Formal engagement is governed by a written service agreement signed with {siteConfig.name}.
            </p>
            <h2>3. Intellectual Property</h2>
            <p>
              All original content, layout, and branding on this site belong to {siteConfig.name}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
