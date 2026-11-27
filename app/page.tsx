import type { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { buildMetadata } from "@/src/lib/seo";
import Hero from "@/src/components/home/Hero";
import IntentTiles from "@/src/components/home/IntentTiles";
import PopularDestinations from "@/src/components/home/PopularDestinations";
import TrustBanner from "@/src/components/home/TrustBanner";
import EligibilityStrip from "@/src/components/home/EligibilityStrip";
import StudyWorkCoachingSection from "@/src/components/home/StudyWorkCoachingSection";
import StatsStrip from "@/src/components/home/StatsStrip";
import LatestUpdates from "@/src/components/home/LatestUpdates";
import AboutSnippet from "@/src/components/home/AboutSnippet";
import TestimonialsCarousel from "@/src/components/home/TestimonialsCarousel";
import CareersCTA from "@/src/components/home/CareersCTA";
import FinalCTA from "@/src/components/home/FinalCTA";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntentTiles />
      <PopularDestinations />
      <TrustBanner />
      <EligibilityStrip />
      <StudyWorkCoachingSection />
      <StatsStrip />
      <LatestUpdates />
      <AboutSnippet />
      <TestimonialsCarousel />
      <CareersCTA />
      <FinalCTA />
    </>
  );
}
