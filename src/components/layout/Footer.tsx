import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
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

function SocialIcon({ name }: { name: "facebook" | "instagram" | "linkedin" | "youtube" | "twitter" }) {
  switch (name) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

const socials: {
  name: "facebook" | "instagram" | "linkedin" | "youtube" | "twitter";
  href: string;
  label: string;
}[] = [
  { name: "facebook", href: siteConfig.socials.facebook, label: "Facebook" },
  { name: "instagram", href: siteConfig.socials.instagram, label: "Instagram" },
  { name: "linkedin", href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { name: "youtube", href: siteConfig.socials.youtube, label: "YouTube" },
  { name: "twitter", href: siteConfig.socials.twitter, label: "Twitter / X" },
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
              className="inline-block mb-4 rounded focus-visible:ring-2 focus-visible:ring-accent-500"
              aria-label="Elevora Services home"
            >
              <Image
                src="/images/logo/elevora-logo-dark.png"
                alt="Elevora Services"
                width={184}
                height={46}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-white/75 text-sm leading-relaxed mb-4">
              Your trusted partner for overseas careers, immigration, and study-abroad — guiding you to the destination of your dreams.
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
              Contact
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-white/75">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/75">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors break-all">
                  {siteConfig.email}
                </a>
              </li>
              {offices.slice(0, 2).map((office) => (
                <li key={office.city} className="flex items-start gap-2 text-sm text-white/75">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                  <span>
                    <strong className="text-white/95">{office.city}</strong>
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

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ name, href, label }) => {
              const isPlaceholder = href.startsWith("TODO_");
              return isPlaceholder ? (
                <span
                  key={label}
                  aria-label={`${label} (coming soon)`}
                  className="text-white/40 p-1 rounded"
                >
                  <SocialIcon name={name} />
                </span>
              ) : (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/65 hover:text-white transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                >
                  <SocialIcon name={name} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
