import type { Metadata } from "next";
import { buildMetadata } from "@/src/lib/seo";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import BlogExplorer from "@/src/components/shared/BlogExplorer";

export const metadata: Metadata = buildMetadata({
  title: "Immigration & Study Abroad Blog",
  description:
    "Latest immigration news, Express Entry draw updates, Germany Opportunity Card guides, IELTS strategies, and international career tips.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Insights & Updates"
        title="Elevora Services Blog"
        subtitle="Practical guides, policy updates, and preparation strategies for global migration, work visas, and international study."
        crumbs={[{ name: "Blog", href: "/blog/" }]}
      />

      <section className="py-14 md:py-20 bg-surface-alt">
        <Container>
          <BlogExplorer />
        </Container>
      </section>
    </>
  );
}
