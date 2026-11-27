"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, Loader2, Send } from "lucide-react";
import { eligibilitySchema, type EligibilityFormValues } from "@/src/lib/validators";
import { sendEnquiry } from "@/src/lib/email";
import { checkRateLimit, recordSubmission } from "@/src/lib/rateLimit";
import { stripHtml, trimObject } from "@/src/lib/utils";
import { Input } from "@/src/components/ui/input";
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

const countriesList = [
  { value: "canada", label: "Canada" },
  { value: "australia", label: "Australia" },
  { value: "germany", label: "Germany" },
  { value: "uk", label: "United Kingdom" },
  { value: "uae", label: "UAE" },
  { value: "europe", label: "Europe" },
];

const visaTypes = [
  "Permanent Residency (PR)",
  "Work Visa / Permit",
  "Student Visa",
  "Visit / Tourist Visa",
  "Business / Investor Visa",
];

const ageRanges = [
  { value: "18-24", label: "18 – 24 years", pts: 20 },
  { value: "25-32", label: "25 – 32 years", pts: 30 },
  { value: "33-39", label: "33 – 39 years", pts: 25 },
  { value: "40-44", label: "40 – 44 years", pts: 15 },
  { value: "45+", label: "45+ years", pts: 0 },
];

const educationLevels = [
  { value: "phd", label: "Doctorate (PhD)", pts: 25 },
  { value: "masters", label: "Master's Degree", pts: 23 },
  { value: "bachelors", label: "Bachelor's Degree", pts: 21 },
  { value: "diploma", label: "Diploma / Trade Certificate", pts: 15 },
  { value: "highschool", label: "High School / Secondary", pts: 5 },
];

const experienceLevels = [
  { value: "0-1", label: "Less than 1 year", pts: 0 },
  { value: "1-2", label: "1 – 2 years", pts: 10 },
  { value: "3-5", label: "3 – 5 years", pts: 15 },
  { value: "6-8", label: "6 – 8 years", pts: 20 },
  { value: "8+", label: "8+ years", pts: 25 },
];

export default function EligibilityForm({
  initialCountry,
}: {
  initialCountry?: string;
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
  } = useForm<EligibilityFormValues>({
    resolver: zodResolver(eligibilitySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      country: initialCountry ?? "",
      visaType: "",
      age: "",
      education: "",
      experience: "",
      languageScore: "",
      consent: false,
      website: "",
    },
  });

  const [watchedAge, watchedEdu, watchedExp, watchedCountry] = useWatch({
    control,
    name: ["age", "education", "experience", "country"],
  });

  const indicativeScore = useMemo(() => {
    const a = ageRanges.find((x) => x.value === watchedAge)?.pts ?? 0;
    const e = educationLevels.find((x) => x.value === watchedEdu)?.pts ?? 0;
    const w = experienceLevels.find((x) => x.value === watchedExp)?.pts ?? 0;
    if (!watchedAge && !watchedEdu && !watchedExp) return null;
    return a + e + w + 20; // baseline language allowance (indicative only)
  }, [watchedAge, watchedEdu, watchedExp]);

  const onSubmit = async (raw: EligibilityFormValues) => {
    if (raw.website && raw.website.length > 0) return;

    if (!minTimeElapsed) {
      setStatus("error");
      setErrorMessage("Please take a moment to review your selections before submitting.");
      return;
    }

    const throttle = checkRateLimit();
    if (!throttle.allowed) {
      setStatus("error");
      setErrorMessage(throttle.reason);
      return;
    }

    setStatus("submitting");
    setErrorMessage(undefined);

    const cleaned = trimObject(raw);
    const summaryMessage = [
      `Visa Type: ${cleaned.visaType}`,
      `Age Range: ${cleaned.age}`,
      `Education: ${cleaned.education}`,
      `Work Experience: ${cleaned.experience}`,
      cleaned.languageScore ? `Language Score: ${stripHtml(cleaned.languageScore)}` : null,
      indicativeScore !== null ? `Indicative Readiness Index: ${indicativeScore}/100` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const res = await sendEnquiry({
      form_type: "eligibility",
      from_name: stripHtml(cleaned.fullName),
      from_email: cleaned.email,
      phone: stripHtml(cleaned.phone),
      country_interest: cleaned.country,
      service: cleaned.visaType,
      message: summaryMessage,
      page_source:
        typeof window !== "undefined" ? window.location.pathname : "/eligibility/",
      submitted_at: new Date().toISOString(),
    });

    if (res.ok) {
      recordSubmission();
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setErrorMessage(res.error);
    }
  };

  return (
    <div className="space-y-6">
      {indicativeScore !== null && (
        <div className="rounded-2xl border border-brand-600/20 bg-blue-50/70 p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Calculator className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-brand-900 font-heading">
                Indicative Profile Readiness{watchedCountry ? ` (${watchedCountry.toUpperCase()})` : ""}:{" "}
                <span className="text-brand-600">{indicativeScore} / 100</span>
              </p>
              <p className="text-xs text-muted">
                Indicative only — official CRS, SkillSelect, or Chancenkarte points are verified during your counsellor assessment.
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="elig-website">Leave blank</label>
          <input
            id="elig-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            id="elig-country"
            label="Target Country"
            required
            error={errors.country?.message}
          >
            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="elig-country" aria-invalid={!!errors.country}>
                    <SelectValue placeholder="Choose a country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countriesList.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>

          <FormField
            id="elig-visa"
            label="Visa Category"
            required
            error={errors.visaType?.message}
          >
            <Controller
              name="visaType"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="elig-visa" aria-invalid={!!errors.visaType}>
                    <SelectValue placeholder="Select visa type" />
                  </SelectTrigger>
                  <SelectContent>
                    {visaTypes.map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField id="elig-age" label="Age Range" required error={errors.age?.message}>
            <Controller
              name="age"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="elig-age" aria-invalid={!!errors.age}>
                    <SelectValue placeholder="Select age" />
                  </SelectTrigger>
                  <SelectContent>
                    {ageRanges.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        {a.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>

          <FormField
            id="elig-edu"
            label="Highest Education"
            required
            error={errors.education?.message}
          >
            <Controller
              name="education"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="elig-edu" aria-invalid={!!errors.education}>
                    <SelectValue placeholder="Select education" />
                  </SelectTrigger>
                  <SelectContent>
                    {educationLevels.map((ed) => (
                      <SelectItem key={ed.value} value={ed.value}>
                        {ed.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>

          <FormField
            id="elig-exp"
            label="Work Experience"
            required
            error={errors.experience?.message}
          >
            <Controller
              name="experience"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="elig-exp" aria-invalid={!!errors.experience}>
                    <SelectValue placeholder="Select years" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceLevels.map((ex) => (
                      <SelectItem key={ex.value} value={ex.value}>
                        {ex.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            id="elig-lang"
            label="Language Test Score (Optional)"
            hint="e.g. IELTS 7.5, PTE 72, German B1, or Not taken yet"
          >
            <Input
              id="elig-lang"
              placeholder="e.g. IELTS 7.5 / Not taken yet"
              {...register("languageScore")}
            />
          </FormField>

          <FormField
            id="elig-name"
            label="Full Name"
            required
            error={errors.fullName?.message}
          >
            <Input
              id="elig-name"
              placeholder="Your full name"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
              {...register("fullName")}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            id="elig-email"
            label="Email Address"
            required
            error={errors.email?.message}
          >
            <Input
              id="elig-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
          </FormField>

          <FormField
            id="elig-phone"
            label="Phone / WhatsApp Number"
            required
            error={errors.phone?.message}
          >
            <Input
              id="elig-phone"
              type="tel"
              placeholder="+91 98765 43210"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
          </FormField>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-start gap-3">
            <Controller
              name="consent"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="elig-consent"
                  checked={field.value}
                  onCheckedChange={(v) => field.onChange(v === true)}
                  aria-invalid={!!errors.consent}
                  className="mt-0.5"
                />
              )}
            />
            <label
              htmlFor="elig-consent"
              className="text-xs sm:text-sm text-muted leading-snug cursor-pointer"
            >
              I agree to be contacted by Elevora Services with my eligibility assessment and accept the{" "}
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
            <p role="alert" className="text-xs font-medium text-danger">
              {errors.consent.message}
            </p>
          )}
        </div>

        <FormStatus
          status={status}
          successTitle="Eligibility Assessment Request Received!"
          successMessage="Our immigration team is reviewing your profile and will share a detailed pathway assessment within 24 hours."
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
              <span>Evaluating profile...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Get My Free Assessment</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
