"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/src/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/src/components/ui/accordion";
import { Button } from "@/src/components/ui/button";
import type { NavMegaItem, NavLink } from "@/src/types";

interface MobileNavProps {
  megaItems: NavMegaItem[];
  simpleLinks: NavLink[];
}

export default function MobileNav({ megaItems, simpleLinks }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open navigation menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-brand-900 hover:bg-surface-alt focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 lg:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="sr-only">Elevora Services</SheetTitle>
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo/elevora-card-mark.svg"
              alt="Elevora Services logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-wider text-brand-900 font-heading uppercase">
                Elevora
              </span>
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#B58E4C] uppercase mt-0.5">
                Services
              </span>
            </span>
          </div>
        </SheetHeader>

        <div className="flex flex-col gap-1 p-6 pt-4">
          {/* Mega-menu items as accordions */}
          <Accordion type="single" collapsible className="w-full">
            {megaItems.map((item) => (
              <AccordionItem key={item.label} value={item.label}>
                <AccordionTrigger className="text-base">{item.label}</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-4 pl-2">
                    {item.columns.map((col) => (
                      <div key={col.country}>
                        <Link
                          href={col.href}
                          onClick={() => setOpen(false)}
                          className="block mb-1 text-xs font-bold uppercase tracking-wider text-brand-900"
                        >
                          {col.country}
                        </Link>
                        <ul className="space-y-1 ml-2">
                          {col.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block py-1 text-sm text-muted hover:text-accent-500 transition-colors"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Simple nav links */}
          <div className="mt-4 flex flex-col gap-1 border-t border-border pt-4">
            {simpleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 px-1 text-base font-medium text-brand-900 hover:text-accent-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/eligibility/" onClick={() => setOpen(false)}>
                Free Eligibility Check
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact/" onClick={() => setOpen(false)}>
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
