import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import { siteConfig } from "@/src/config/site";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} describing how contact and eligibility enquiry data is collected and handled.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        badge="Legal (Draft — To Be Reviewed)"
        title="Privacy Policy"
        subtitle="Placeholder privacy policy text — to be reviewed and finalised by Elevora Services legal counsel before launch (TODO_LEGAL)."
        crumbs={[{ name: "Privacy Policy", href: "/privacy-policy/" }]}
      />

      <section className="py-14 md:py-18 bg-white">
        <Container>
          <div className="max-w-3xl elora-prose">
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Placeholder Notice (TODO_LEGAL):</strong> This document is template copy and must be reviewed by the business before publishing.
            </p>
            <h2>1. Information We Collect</h2>
            <p>
              When you submit a Contact Us, Free Eligibility Check, or Newsletter form on {siteConfig.name}, we collect the contact details and profile information you voluntarily provide (such as your name, email address, phone number, target country, and message).
            </p>
            <h2>2. How We Use Your Information</h2>
            <p>
              We use your submitted details solely to respond to your enquiry, evaluate potential visa or study pathways, and share requested updates. We do not sell your personal information to third parties.
            </p>
            <h2>3. Data Retention &amp; Contact</h2>
            <p>
              To request access to, correction of, or deletion of your enquiry records, please contact us at {siteConfig.email}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
