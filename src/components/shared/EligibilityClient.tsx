"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import EligibilityForm from "@/src/components/forms/EligibilityForm";

export default function EligibilityClient() {
  const searchParams = useSearchParams();
  const country = searchParams.get("country") ?? undefined;
  return <EligibilityForm initialCountry={country} />;
}
