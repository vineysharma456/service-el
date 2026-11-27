import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/src/types";
import { Badge } from "@/src/components/ui/badge";
import { formatDate } from "@/src/lib/utils";
import ImageWithFallback from "./ImageWithFallback";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="elora-card flex flex-col overflow-hidden h-full">
      <Link
        href={`/blog/${post.slug}/`}
        className="group relative block aspect-[16/9] w-full overflow-hidden bg-brand-900"
      >
        <ImageWithFallback
          src={post.cover}
          alt={post.title}
          width={640}
          height={360}
          fallbackLabel={post.category}
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="default" className="bg-brand-900/90 backdrop-blur-sm">
            {post.category}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs text-muted mb-2.5">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <h3 className="text-lg font-bold text-brand-900 font-heading mb-2 leading-snug">
          <Link
            href={`/blog/${post.slug}/`}
            className="hover:text-accent-600 transition-colors"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-muted line-clamp-3 mb-4 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-3 border-t border-border">
          <Link
            href={`/blog/${post.slug}/`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-accent-600 transition-colors"
          >
            <span>Read article</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
