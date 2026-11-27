import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import type { FAQ } from "@/src/types";
import { faqJsonLd } from "@/src/lib/seo";

interface FAQAccordionProps {
  faqs: FAQ[];
  includeJsonLd?: boolean;
}

export default function FAQAccordion({
  faqs,
  includeJsonLd = true,
}: FAQAccordionProps) {
  if (!faqs.length) return null;

  return (
    <div>
      {includeJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
        />
      )}
      <Accordion
        type="single"
        collapsible
        className="w-full rounded-2xl border border-border bg-white px-6 shadow-sm"
      >
        {faqs.map((faq, index) => (
          <AccordionItem
            key={faq.q}
            value={`faq-${index}`}
            className={index === faqs.length - 1 ? "border-b-0" : undefined}
          >
            <AccordionTrigger className="text-base md:text-lg font-semibold">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm md:text-base">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
