"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { cn } from "@/src/lib/utils";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <>
      {/* Fixed bottom-right: WhatsApp + scroll to top */}
      <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3">
        {/* Scroll to top */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full bg-white border border-border text-brand-900 shadow-md hover:bg-surface-alt transition-all duration-300",
            showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          )}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* WhatsApp */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
          style={{ width: "3.25rem", height: "3.25rem" }}
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>

      {/* Fixed bottom-left (mobile only): Call now */}
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label={`Call us at ${siteConfig.phoneDisplay}`}
        className="fixed bottom-6 left-4 z-50 flex items-center gap-2 rounded-full bg-brand-900 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 md:hidden"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Call Now</span>
      </a>
    </>
  );
}
