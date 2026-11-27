"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MegaMenu from "./MegaMenu";
import MobileNav from "./MobileNav";
import { Button } from "@/src/components/ui/button";
import { megaMenuItems } from "@/src/data/navigation";
import { cn } from "@/src/lib/utils";

const simpleNavLinks = [
  { label: "Coaching", href: "/coaching/" },
  { label: "Blog", href: "/blog/" },
];

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mobileSimpleLinks = [
    ...simpleNavLinks,
    { label: "Destinations", href: "/destinations/" },
    { label: "All Services", href: "/services/" },
    { label: "Testimonials", href: "/testimonials/" },
    { label: "About Us", href: "/about/" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-300",
        scrolled
          ? "border-border shadow-sm"
          : "border-border/50"
      )}
    >
      <div
        className={cn(
          "max-w-[1280px] mx-auto px-4 md:px-6 flex items-center gap-4 transition-[height] duration-300",
          scrolled ? "h-14" : "h-16"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className="mr-2 flex items-center shrink-0 focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
          aria-label="Elevora Services home"
        >
          <Image
            src="/images/logo/elevora-logo-light.png"
            alt="Elevora Services"
            width={180}
            height={45}
            priority
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex flex-1 items-center gap-1">
          <MegaMenu items={megaMenuItems} activePathname={pathname} />

          <nav aria-label="Secondary" className="ml-1 flex items-center gap-1">
            {simpleNavLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500",
                    isActive
                      ? "text-accent-500 bg-surface-alt"
                      : "text-brand-900 hover:text-accent-500 hover:bg-surface-alt"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Spacer on mobile */}
        <div className="flex-1 lg:hidden" />

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Button asChild variant="outline" size="sm">
            <Link href="/eligibility/">Free Eligibility Check</Link>
          </Button>
          <Button asChild variant="primary" size="sm">
            <Link href="/contact/">Contact Us</Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <MobileNav megaItems={megaMenuItems} simpleLinks={mobileSimpleLinks} />
      </div>
    </header>
  );
}
