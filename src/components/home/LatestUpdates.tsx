"use client";

import React from "react";
import Container from "@/src/components/shared/Container";
import SectionHeading from "@/src/components/shared/SectionHeading";
import BlogCard from "@/src/components/shared/BlogCard";
import CTAButton from "@/src/components/shared/CTAButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { blogPosts } from "@/src/data/blog";

const tabs = [
  {
    id: "all",
    label: "Latest News",
    posts: blogPosts.slice(0, 3),
  },
  {
    id: "migration",
    label: "PR & Immigration Blog",
    posts: blogPosts.filter((p) =>
      ["Canada", "Germany", "UAE", "Australia"].includes(p.category)
    ).slice(0, 3),
  },
  {
    id: "career",
    label: "Jobs & Test Prep",
    posts: blogPosts.filter((p) =>
      ["Germany", "IELTS", "Australia"].includes(p.category)
    ).slice(0, 3),
  },
];

export default function LatestUpdates() {
  return (
    <section className="py-16 md:py-24 bg-surface-alt">
      <Container>
        <SectionHeading
          eyebrow="Immigration News & Guides"
          title="Latest Updates & Expert Insights"
          subtitle="Stay informed on Express Entry draws, Opportunity Card scoring, IELTS targets, and study policies."
        />

        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-center">
            <TabsList aria-label="Latest update categories">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tab.posts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-10 text-center">
          <CTAButton href="/blog/" variant="outline">
            See All Articles
          </CTAButton>
        </div>
      </Container>
    </section>
  );
}
