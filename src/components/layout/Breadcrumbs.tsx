"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { breadcrumbJsonLd } from "@/src/lib/seo";

export type Crumb = { name: string; href: string };

interface BreadcrumbsProps {
  crumbs: Crumb[];
}

export default function Breadcrumbs({ crumbs }: BreadcrumbsProps) {
  const allCrumbs = [{ name: "Home", href: "/" }, ...crumbs];

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(allCrumbs)),
        }}
      />

      <nav aria-label="Breadcrumb" className="py-3">
        <ol
          className="flex flex-wrap items-center gap-1 text-sm text-muted"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {allCrumbs.map((crumb, index) => {
            const isLast = index === allCrumbs.length - 1;
            return (
              <li
                key={crumb.href}
                className="flex items-center gap-1"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                {index > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-border shrink-0" aria-hidden="true" />
                )}
                {index === 0 && (
                  <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                {isLast ? (
                  <span
                    className="text-brand-900 font-medium"
                    aria-current="page"
                    itemProp="name"
                  >
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="hover:text-accent-500 transition-colors"
                    itemProp="item"
                  >
                    <span itemProp="name">{crumb.name}</span>
                  </Link>
                )}
                <meta itemProp="position" content={String(index + 1)} />
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
