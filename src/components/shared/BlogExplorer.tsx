"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { blogPosts, blogCategories } from "@/src/data/blog";
import BlogCard from "@/src/components/shared/BlogCard";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/src/lib/utils";

export default function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat = category === "All" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        {/* Category chips */}
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2"
        >
          {blogCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-brand-900 text-white"
                    : "bg-white border border-border text-brand-900 hover:border-accent-500 hover:text-accent-600"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides & news..."
            className="pl-10 rounded-full"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-10 text-center">
          <p className="font-bold text-brand-900 font-heading mb-1">
            No matching articles found
          </p>
          <p className="text-sm text-muted">
            Try clearing your search term or selecting &ldquo;All&rdquo; categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
