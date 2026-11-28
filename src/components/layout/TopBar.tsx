import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/src/config/site";

export default function TopBar() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <div className="bg-brand-900 text-white text-sm py-2 px-4">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
        {/* Left: phone */}
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex items-center gap-1.5 hover:text-accent-500 transition-colors"
          aria-label={`Call us at ${siteConfig.phoneDisplay}`}
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">{siteConfig.phoneDisplay}</span>
        </a>

        {/* Right: WhatsApp + Contact link */}
        <div className="flex items-center gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
            aria-label="Chat with us on WhatsApp"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>
          <Link
            href="/contact/"
            className="hidden sm:inline hover:text-white/80 transition-colors"
          >
            Contact Us
          </Link>
          <Link
            href="/eligibility/"
            className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-accent-600 shadow-xs hover:bg-surface-cream transition-colors"
          >
            Free Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}
