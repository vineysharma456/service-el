"use client";

import React, { useEffect, useRef, useState } from "react";
import { Award, MapPin, MessageCircle, Users } from "lucide-react";
import type { Stat } from "@/src/types";

const iconMap = {
  Users,
  MessageCircle,
  Award,
  MapPin,
} as const;

interface StatCardProps {
  stat: Stat;
}

export default function StatCard({ stat }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(stat.value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const duration = 900;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(stat.value * eased));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.value, hasAnimated]);

  const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? Award;

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-400/20 text-accent-400">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-white font-heading tabular-nums">
        {displayValue.toLocaleString("en-US")}
        {stat.suffix ?? ""}
      </div>
      <p className="mt-1 text-sm text-white/80 font-medium">{stat.label}</p>
    </div>
  );
}
