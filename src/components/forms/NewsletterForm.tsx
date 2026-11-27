"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, Send } from "lucide-react";
import { newsletterSchema, type NewsletterFormValues } from "@/src/lib/validators";
import { sendEnquiry } from "@/src/lib/email";
import { checkRateLimit, recordSubmission } from "@/src/lib/rateLimit";

export default function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: NewsletterFormValues) => {
    const throttle = checkRateLimit();
    if (!throttle.allowed) {
      setStatus("error");
      setErrorMsg(throttle.reason ?? "Please wait before subscribing again.");
      return;
    }

    setStatus("submitting");
    setErrorMsg(null);

    const res = await sendEnquiry({
      form_type: "newsletter",
      from_name: "Newsletter Subscriber",
      from_email: data.email.trim(),
      phone: "N/A",
      message: "Subscribed to Elevora Services visa & immigration updates.",
      page_source: typeof window !== "undefined" ? window.location.pathname : "/",
      submitted_at: new Date().toISOString(),
    });

    if (res.ok) {
      recordSubmission();
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setErrorMsg(res.error ?? "Subscription unavailable right now.");
    }
  };

  return (
    <div className="rounded-xl bg-white/5 border border-white/10 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
        Visa &amp; Draw Alerts
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex gap-2">
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address for visa updates
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          placeholder="Your email address"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className="flex-1 min-w-0 h-9 rounded-full bg-white/10 border border-white/20 px-3.5 text-xs text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent-500"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          aria-label="Subscribe to newsletter"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white hover:bg-accent-600 transition-colors disabled:opacity-50"
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : status === "success" ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </form>
      {errors.email && (
        <p role="alert" className="mt-1.5 text-xs text-red-300">
          {errors.email.message}
        </p>
      )}
      {status === "success" && (
        <p role="status" aria-live="polite" className="mt-1.5 text-xs text-green-300">
          Subscribed! Thank you for joining.
        </p>
      )}
      {status === "error" && errorMsg && (
        <p role="status" aria-live="polite" className="mt-1.5 text-xs text-red-300">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
