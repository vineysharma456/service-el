/**
 * Single source of truth for all brand / contact values.
 */
export const siteConfig = {
  name: "Elevora Services",
  tagline: "Opening Doors to the World",
  description:
    "Elevora Services is an expert visa consultancy for student visas, work permits, travel visas, permanent residency, and passport services.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://service-el.vercel.app",
  websiteDisplay: "service-el.vercel.app",

  // ── Contact ──────────────────────────────────────────────────────
  phone: "+917206718133",
  phoneDisplay: "+91 7206718133",
  whatsapp: "917206718133",
  whatsappMessage: "Hi Elevora Services, I would like to know more about your visa and immigration services.",
  email: "elevoraservices@gmail.com",
  address: "Cabin No. C-2, Second Floor, SCO-914, Sector-13, Chandigarh 160101",

  // ── About ────────────────────────────────────────────────────────
  foundingYear: "TODO_ABOUT_FOUNDING_YEAR",
  teamSize: "TODO_ABOUT_TEAM_SIZE",
  officeCount: "1",
  successfulApplicants: "10,000+",

  // ── EmailJS (client-side, public by design) ───────────────────────
  emailjs: {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
  },

  // ── Metadata ────────────────────────────────────────────────────
  ogImage: "/og-default.svg",
} as const;

export type SiteConfig = typeof siteConfig;
