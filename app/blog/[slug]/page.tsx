import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { articleJsonLd, buildMetadata } from "@/src/lib/seo";
import { blogPosts, getBlogPostBySlug } from "@/src/data/blog";
import { formatDate } from "@/src/lib/utils";
import PageHero from "@/src/components/shared/PageHero";
import Container from "@/src/components/shared/Container";
import BlogCard from "@/src/components/shared/BlogCard";
import CTAButton from "@/src/components/shared/CTAButton";
import ImageWithFallback from "@/src/components/shared/ImageWithFallback";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  return buildMetadata({
    title: post ? post.title : "Article",
    description: post ? post.excerpt : "Read immigration insights from Elevora Services.",
    path: `/blog/${slug}/`,
    image: post?.cover,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: post.title,
              description: post.excerpt,
              path: `/blog/${post.slug}/`,
              date: post.date,
              image: post.cover,
            })
          ),
        }}
      />

      <PageHero
        badge={post.category}
        title={post.title}
        subtitle={post.excerpt}
        crumbs={[
          { name: "Blog", href: "/blog/" },
          { name: post.title, href: `/blog/${post.slug}/` },
        ]}
      />

      <article className="py-12 md:py-18 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-6">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-accent-500" aria-hidden="true" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border mb-8 aspect-[16/9]">
              <ImageWithFallback
                src={post.cover}
                alt={post.title}
                width={960}
                height={540}
                priority
                fallbackLabel={post.category}
                className="h-full w-full"
              />
            </div>

            <div
              className="elora-prose text-base md:text-lg"
              dangerouslySetInnerHTML={{ __html: post.body }}
            />

            <div className="mt-10 rounded-2xl bg-surface-alt border border-border p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-brand-900 font-heading">
                  Need personalised advice on this pathway?
                </h2>
                <p className="text-sm text-muted">
                  Request a free eligibility check or speak directly with an advisor.
                </p>
              </div>
              <CTAButton href="/eligibility/" variant="primary" className="shrink-0">
                Check Eligibility
              </CTAButton>
            </div>

            <div className="mt-8">
              <Link
                href="/blog/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-accent-600"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all articles</span>
              </Link>
            </div>
          </div>
        </Container>
      </article>

      <section className="py-14 bg-surface-alt border-t border-border">
        <Container>
          <h2 className="text-2xl font-bold text-brand-900 font-heading mb-6">
            More Guides &amp; Updates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
