/**
 * Single source of truth for all brand / contact values.
 * Replace TODO_ placeholders with real content before going live.
 */
export const siteConfig = {
  name: "Elevora Services",
  tagline: "Your Trusted Partner for Global Careers & Immigration",
  description:
    "Elevora Services is a leading overseas careers, immigration, and study-abroad consultancy. We guide you to Canada, Australia, Germany, UK, UAE, and Europe with expert visa counselling.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.elevoraservices.com", // TODO_DOMAIN

  // ── Contact ──────────────────────────────────────────────────────
  phone: "TODO_CONTACT_PHONE", // e.g. "+91 98765 43210"
  phoneDisplay: "TODO_CONTACT_PHONE_DISPLAY", // e.g. "+91-98765-43210"
  whatsapp: "TODO_CONTACT_WHATSAPP", // digits only, e.g. "919876543210"
  whatsappMessage: "Hi Elevora Services, I would like to know more about your services.",
  email: "TODO_CONTACT_EMAIL", // e.g. "enquiries@elevoraservices.com"

  // ── Social ───────────────────────────────────────────────────────
  socials: {
    facebook: "TODO_SOCIALS_FACEBOOK",
    instagram: "TODO_SOCIALS_INSTAGRAM",
    linkedin: "TODO_SOCIALS_LINKEDIN",
    youtube: "TODO_SOCIALS_YOUTUBE",
    twitter: "TODO_SOCIALS_TWITTER",
  },

  // ── About ────────────────────────────────────────────────────────
  foundingYear: "TODO_ABOUT_FOUNDING_YEAR", // e.g. "2015"
  teamSize: "TODO_ABOUT_TEAM_SIZE", // e.g. "50+"
  officeCount: "TODO_ABOUT_OFFICE_COUNT", // e.g. "4"
  successfulApplicants: "TODO_ABOUT_SUCCESSFUL_APPLICANTS", // e.g. "10,000+"

  // ── EmailJS (client-side, public by design) ───────────────────────
  emailjs: {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
  },

  // ── Metadata ────────────────────────────────────────────────────
  ogImage: "/og-default.svg",
  twitterHandle: "TODO_SOCIALS_TWITTER_HANDLE",
} as const;

export type SiteConfig = typeof siteConfig;
