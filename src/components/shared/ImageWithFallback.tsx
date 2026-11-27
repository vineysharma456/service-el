"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/src/lib/utils";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
  fallbackBadge?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  width = 800,
  height = 500,
  priority = false,
  className,
  fallbackLabel,
  fallbackBadge,
}: ImageWithFallbackProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-brand-900 via-brand-800 to-brand-600 text-white p-6 text-center select-none",
          className
        )}
      >
        {fallbackBadge && (
          <span className="text-3xl mb-2" aria-hidden="true">
            {fallbackBadge}
          </span>
        )}
        <span className="font-heading font-bold text-base md:text-lg tracking-tight">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={cn("object-cover", className)}
      onError={() => setErrored(true)}
    />
  );
}
