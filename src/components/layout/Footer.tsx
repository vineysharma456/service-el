import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { offices } from "@/src/data/offices";
import FooterDirectory from "./FooterDirectory";
import NewsletterForm from "@/src/components/forms/NewsletterForm";
import { Button } from "@/src/components/ui/button";

const aboutLinks = [
  { label: "About Us", href: "/about/" },
  { label: "Our Team", href: "/about/#team" },
  { label: "Testimonials", href: "/testimonials/" },
  { label: "Blog", href: "/blog/" },
];

const serviceLinks = [
  { label: "PR & Migration", href: "/services/?cat=migrate" },
  { label: "Work Abroad", href: "/work/" },
  { label: "Study Abroad", href: "/study/" },
  { label: "Visit Visas", href: "/visit/" },
  { label: "IELTS / PTE Coaching", href: "/coaching/" },
  { label: "Free Eligibility Check", href: "/eligibility/" },
];

const destinationLinks = [
  { label: "Canada", href: "/destinations/canada/" },
  { label: "Australia", href: "/destinations/australia/" },
  { label: "Germany", href: "/destinations/germany/" },
  { label: "United Kingdom", href: "/destinations/uk/" },
  { label: "UAE", href: "/destinations/uae/" },
  { label: "Europe", href: "/destinations/europe/" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
  { label: "Refund Policy", href: "/refund-policy/" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-white" aria-label="Site footer">
      {/* ── CTA Band ─────────────────────────────────────── */}
      <div className="bg-accent-500 py-10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              Ready to begin your global journey?
            </h2>
            <p className="text-white/95 text-sm">
              Get a free eligibility assessment — no obligation, no cost.
            </p>
          </div>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="bg-white text-brand-900 hover:bg-surface-alt shrink-0"
          >
            <Link href="/eligibility/">Check My Eligibility</Link>
          </Button>
        </div>
      </div>

      {/* ── Link columns ─────────────────────────────────── */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-4 rounded-xl focus-visible:ring-2 focus-visible:ring-accent-500"
              aria-label="Elevora Services home"
            >
              <Image
                src="/images/logo/elevora-card-mark-gold.svg"
                alt="Elevora Services logo"
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-wider text-white font-heading uppercase">
                  Elevora
                </span>
                <span className="text-[11px] font-semibold tracking-[0.26em] text-[#D4AF6A] uppercase mt-0.5">
                  Services
                </span>
              </span>
            </Link>
            <p className="text-white/75 text-sm leading-relaxed mb-4">
              {siteConfig.tagline} — expert visa consultancy for student visas, work permits, travel visas, and permanent residency.
            </p>
            <ul className="space-y-1.5">
              {aboutLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              Services
            </h3>
            <ul className="space-y-1.5">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              Destinations
            </h3>
            <ul className="space-y-1.5">
              {destinationLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              Administration Office
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-white/80">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/80">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/80">
                <Globe className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                <a
                  href={siteConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.websiteDisplay}
                </a>
              </li>
              {offices.map((office) => (
                <li key={office.city} className="flex items-start gap-2 text-sm text-white/80">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                  <span>
                    <strong className="text-white">{office.city}</strong>
                    <br />
                    {office.address}
                  </span>
                </li>
              ))}
            </ul>
            <NewsletterForm />
          </div>
        </div>

        {/* SEO Footer Directory */}
        <FooterDirectory />

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Legal links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-white/65">
            {legalLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/60 text-center md:text-right">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
