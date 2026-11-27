// ─── Navigation ───────────────────────────────────────────────────
export type NavLink = { label: string; href: string };

export type NavMegaItem = {
  label: string;
  href: string;
  trigger: "migrate" | "work" | "study" | "visit";
  columns: NavColumn[];
};

export type NavColumn = {
  country: string;
  href: string;
  links: NavLink[];
};

// ─── Destinations ─────────────────────────────────────────────────
export type ServiceRef = { label: string; href: string };

export type Country = {
  slug: string;
  name: string;
  flagEmoji?: string;
  image: string;
  tagline: string;
  overview: string;
  services: ServiceRef[];
  highlights: string[];
  faqs: FAQ[];
};

// ─── Services ─────────────────────────────────────────────────────
export type ServiceCategory =
  | "migrate"
  | "work"
  | "study"
  | "visit"
  | "business"
  | "coaching";

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  countrySlug?: string;
  summary: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  process: ProcessStep[];
  faqs: FAQ[];
};

export type ProcessStep = { step: string; description: string };

export type FAQ = { q: string; a: string };

// ─── Stats ────────────────────────────────────────────────────────
export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
};

// ─── Testimonials ─────────────────────────────────────────────────
export type Testimonial = {
  name: string;
  role?: string;
  country?: string;
  quote: string;
  avatar?: string;
  videoUrl?: string;
};

// ─── Blog ─────────────────────────────────────────────────────────
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  cover: string;
  body: string;
};

// ─── Offices ──────────────────────────────────────────────────────
export type Office = {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  mapUrl?: string;
};

// ─── Coaching ─────────────────────────────────────────────────────
export type CoachingCourse = {
  slug: string;
  name: string;
  fullName: string;
  description: string;
  highlights: string[];
  schedule: string;
  mode: string;
};
