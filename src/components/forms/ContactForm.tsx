"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/src/lib/validators";
import { sendEnquiry } from "@/src/lib/email";
import { checkRateLimit, recordSubmission } from "@/src/lib/rateLimit";
import { stripHtml, trimObject } from "@/src/lib/utils";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Button } from "@/src/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import FormField from "./FormField";
import FormStatus from "./FormStatus";

const countryOptions = [
  "Canada",
  "Australia",
  "Germany",
  "United Kingdom",
  "UAE",
  "Europe",
  "Other",
];

const serviceOptions = [
  "Migrate / PR",
  "Work Abroad",
  "Study Abroad",
  "Visit Visa",
  "Business / Investor",
  "Test Coaching",
  "Other",
];

export default function ContactForm({
  defaultCountry,
  defaultService,
}: {
  defaultCountry?: string;
  defaultService?: string;
}) {
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeElapsed(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      countryInterest: defaultCountry ?? "",
      service: defaultService ?? "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (raw: ContactFormValues) => {
    // Honeypot check
    if (raw.website && raw.website.length > 0) {
      return;
    }

    // Minimum time-on-form anti-spam check (3 seconds)
    if (!minTimeElapsed) {
      setStatus("error");
      setErrorMessage("Please take a moment to review your details before submitting.");
      return;
    }

    // Client-side rate limit
    const throttle = checkRateLimit();
    if (!throttle.allowed) {
      setStatus("error");
      setErrorMessage(throttle.reason);
      return;
    }

    setStatus("submitting");
    setErrorMessage(undefined);

    const cleaned = trimObject(raw);
    const res = await sendEnquiry({
      form_type: "contact",
      from_name: stripHtml(cleaned.fullName),
      from_email: cleaned.email,
      phone: stripHtml(cleaned.phone),
      country_interest: cleaned.countryInterest || "Not specified",
      service: cleaned.service || "Not specified",
      message: stripHtml(cleaned.message),
      page_source: typeof window !== "undefined" ? window.location.pathname : "/contact/",
      submitted_at: new Date().toISOString(),
    });

    if (res.ok) {
      recordSubmission();
      setStatus("success");
      reset();
      if (typeof window !== "undefined") {
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer?.push({ event: "elevora_enquiry_submitted", form_type: "contact" });
      }
    } else {
      setStatus("error");
      setErrorMessage(res.error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="contact-fullName"
          label="Full Name"
          required
          error={errors.fullName?.message}
        >
          <Input
            id="contact-fullName"
            placeholder="e.g. Priya Sharma"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
            {...register("fullName")}
          />
        </FormField>

        <FormField
          id="contact-email"
          label="Email Address"
          required
          error={errors.email?.message}
        >
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="contact-phone"
          label="Phone / WhatsApp Number"
          required
          error={errors.phone?.message}
        >
          <Input
            id="contact-phone"
            type="tel"
            placeholder="+91 98765 43210"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            {...register("phone")}
          />
        </FormField>

        <FormField id="contact-country" label="Country of Interest">
          <Controller
            name="countryInterest"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="contact-country">
                  <SelectValue placeholder="Select a destination" />
                </SelectTrigger>
                <SelectContent>
                  {countryOptions.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>
      </div>

      <FormField id="contact-service" label="Service Interested In">
        <Controller
          name="service"
          control={control}
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="contact-service">
                <SelectValue placeholder="Select a service category" />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <FormField
        id="contact-message"
        label="How can we help you?"
        required
        error={errors.message?.message}
      >
        <Textarea
          id="contact-message"
          placeholder="Tell us briefly about your education, work experience, and target timeline..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...register("message")}
        />
      </FormField>

      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <Controller
            name="consent"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="contact-consent"
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v === true)}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                className="mt-0.5"
              />
            )}
          />
          <label
            htmlFor="contact-consent"
            className="text-xs sm:text-sm text-muted leading-snug cursor-pointer"
          >
            I agree to be contacted by Elevora Services regarding my enquiry and accept the{" "}
            <Link
              href="/privacy-policy/"
              className="text-brand-600 underline hover:text-accent-600"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        {errors.consent && (
          <p id="contact-consent-error" role="alert" className="text-xs font-medium text-danger">
            {errors.consent.message}
          </p>
        )}
      </div>

      <FormStatus
        status={status}
        errorMessage={errorMessage}
        onRetry={() => setStatus("idle")}
      />

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry</span>
          </>
        )}
      </Button>
    </form>
  );
}
