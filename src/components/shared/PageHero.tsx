import React from "react";
import Container from "./Container";
import Breadcrumbs, { type Crumb } from "@/src/components/layout/Breadcrumbs";
import { Badge } from "@/src/components/ui/badge";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  crumbs: Crumb[];
  actions?: React.ReactNode;
}

export default function PageHero({
  title,
  subtitle,
  badge,
  crumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="elora-hero-grid text-white py-12 md:py-16 border-b border-white/10">
      <Container>
        <div className="[&_nav]:pt-0 [&_nav]:pb-4 [&_ol]:text-white/75 [&_span[aria-current='page']]:text-white [&_a:hover]:text-accent-500">
          <Breadcrumbs crumbs={crumbs} />
        </div>

        <div className="max-w-3xl">
          {badge && (
            <Badge
              variant="accent"
              className="mb-4 bg-accent-500/20 text-white border-accent-500/40"
            >
              {badge}
            </Badge>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-heading tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base md:text-lg text-white/85 leading-relaxed">
              {subtitle}
            </p>
          )}
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </Container>
    </section>
  );
}
