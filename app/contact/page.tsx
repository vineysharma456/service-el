import type { Metadata } from "next";
import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/src/lib/seo";
import { siteConfig } from "@/src/config/site";
import { offices } from "@/src/data/offices";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import ContactForm from "@/src/components/forms/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact Elevora Services Administration Office in Sector-13, Chandigarh for student visas, work permits, travel visas, and immigration counselling.",
  path: "/contact/",
});

export default function ContactPage() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: `${siteConfig.url}/contact/`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cabin No. C-2, Second Floor, SCO-914, Sector-13",
      addressLocality: "Chandigarh",
      postalCode: "160101",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      <PageHero
        badge="Get in Touch"
        title="Contact Elevora Services"
        subtitle="Have a question about student visas, work permits, travel visas, or PR pathways? Send us a message or visit our Administration Office in Chandigarh."
        crumbs={[{ name: "Contact Us", href: "/contact/" }]}
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact form */}
            <div className="lg:col-span-7 elora-card p-6 md:p-8">
              <h2 className="text-2xl font-bold text-brand-900 font-heading mb-1.5">
                Send Us an Enquiry
              </h2>
              <p className="text-sm text-muted mb-6">
                Fill in your details below and an advisor will contact you shortly.
              </p>
              <ContactForm />
            </div>

            {/* Direct contact + Administration Office */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="elora-card p-6 space-y-4">
                <h2 className="text-xl font-bold text-brand-900 font-heading">
                  Primary Contact
                </h2>

                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-start gap-3 rounded-xl bg-surface-alt p-3.5 hover:bg-accent-50 transition-colors"
                >
                  <Phone className="h-5 w-5 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Phone
                    </p>
                    <p className="text-sm font-bold text-brand-900">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 rounded-xl bg-surface-alt p-3.5 hover:bg-accent-50 transition-colors"
                >
                  <Mail className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Email
                    </p>
                    <p className="text-sm font-bold text-brand-900 break-all">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl bg-surface-alt p-3.5 hover:bg-accent-50 transition-colors"
                >
                  <Globe className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Website
                    </p>
                    <p className="text-sm font-bold text-brand-900">
                      {siteConfig.websiteDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl bg-green-50 border border-green-200 p-3.5 hover:bg-green-100 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      WhatsApp Counselling
                    </p>
                    <p className="text-sm font-bold text-brand-900">
                      Chat with us on {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2 text-xs text-muted pt-1">
                  <Clock className="h-4 w-4 text-accent-500 shrink-0" aria-hidden="true" />
                  <span>Monday – Saturday, 9:30 AM – 6:30 PM</span>
                </div>
              </div>

              <div className="elora-card p-6 space-y-4">
                <h2 className="text-xl font-bold text-brand-900 font-heading">
                  Administration Office
                </h2>
                <div className="space-y-4">
                  {offices.map((office) => (
                    <div key={office.city} className="flex items-start gap-2.5">
                      <MapPin
                        className="h-4 w-4 text-accent-500 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-bold text-brand-900">
                          {office.city}
                        </p>
                        <p className="text-xs font-medium text-accent-600">
                          {office.country}
                        </p>
                        <p className="text-muted text-sm mt-1">
                          {office.address}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
