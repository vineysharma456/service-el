"use client";

import React, { useEffect, useRef } from "react";
import { CheckCircle2, AlertCircle, Phone, MessageCircle, RotateCcw } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Button } from "@/src/components/ui/button";

interface FormStatusProps {
  status: "idle" | "submitting" | "success" | "error";
  successTitle?: string;
  successMessage?: string;
  errorMessage?: string;
  onRetry?: () => void;
}

export default function FormStatus({
  status,
  successTitle = "Thank you! Your enquiry has been received.",
  successMessage = "We'll reply within 24 hours. A counsellor will review your profile and reach out shortly.",
  errorMessage,
  onRetry,
}: FormStatusProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (status === "success" || status === "error") {
      ref.current?.focus();
    }
  }, [status]);

  if (status === "idle" || status === "submitting") return null;

  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  if (status === "success") {
    return (
      <div
        ref={ref}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-success/30 bg-green-50 p-5 text-brand-900 focus:outline-none"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold text-sm md:text-base font-heading">
              {successTitle}
            </p>
            <p className="mt-1 text-sm text-ink/80">{successMessage}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-danger/30 bg-red-50 p-5 text-brand-900 focus:outline-none"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-danger shrink-0 mt-0.5" aria-hidden="true" />
        <div className="flex-1">
          <p className="font-bold text-sm md:text-base font-heading text-danger">
            Could not send enquiry
          </p>
          <p className="mt-1 text-sm text-ink/80">
            {errorMessage ??
              `Please call us at ${siteConfig.phoneDisplay} or WhatsApp us directly.`}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {onRetry && (
              <Button type="button" variant="outline" size="sm" onClick={onRetry}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Try again</span>
              </Button>
            )}
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-border px-3.5 py-1.5 text-xs font-semibold text-brand-900 hover:border-brand-900"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
