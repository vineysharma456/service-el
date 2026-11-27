"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { services } from "@/src/data/services";
import ServiceCard from "@/src/components/shared/ServiceCard";
import { cn } from "@/src/lib/utils";

const categories = [
  { id: "all", label: "All Services" },
  { id: "migrate", label: "Migrate / PR" },
  { id: "work", label: "Work Abroad" },
  { id: "study", label: "Study Abroad" },
  { id: "visit", label: "Visit Visas" },
  { id: "business", label: "Business & Investor" },
];

export default function ServicesCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat") ?? "all";
  const selected = categories.some((c) => c.id === catParam) ? catParam : "all";

  const filtered = useMemo(
    () =>
      selected === "all"
        ? services
        : services.filter((s) => s.category === selected),
    [selected]
  );

  const handleSelect = (id: string) => {
    const target = id === "all" ? "/services/" : `/services/?cat=${id}`;
    router.replace(target, { scroll: false });
  };

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter services by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = selected === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelect(cat.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                active
                  ? "bg-brand-900 text-white shadow-sm"
                  : "bg-white border border-border text-brand-900 hover:border-accent-500 hover:text-accent-600"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
