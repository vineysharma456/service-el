/**
 * EmailJS wrapper — the ONLY network call in this application.
 * All other pages are fully static.
 *
 * Setup: see README section "EmailJS Configuration"
 */

export type EnquiryPayload = {
  form_type: "contact" | "eligibility" | "newsletter";
  from_name: string;
  from_email: string;
  phone: string;
  country_interest?: string;
  service?: string;
  message: string;
  page_source: string;
  submitted_at: string;
};

export type SendResult = { ok: boolean; error?: string };

export async function sendEnquiry(payload: EnquiryPayload): Promise<SendResult> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[Elevora] EmailJS environment variables are not set. " +
          "Copy .env.example to .env.local and fill in your EmailJS credentials."
      );
    }
    return {
      ok: false,
      error:
        "Email service is not configured. Please contact us directly by phone or WhatsApp.",
    };
  }

  try {
    const { default: emailjs } = await import("@emailjs/browser");
    await emailjs.send(serviceId, templateId, payload as Record<string, unknown>, {
      publicKey,
    });
    return { ok: true };
  } catch (err: unknown) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[Elevora] EmailJS error:", err);
    }
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";
    return { ok: false, error: message };
  }
}
