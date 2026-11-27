# Elora Services Website: Implementation Plan

> **Purpose of this file:** a complete, self-contained build spec for an AI coding agent (Kiro, Antigravity, Cursor, etc.). Build the project from scratch by following the phases in order. Do not skip the "Rules for the agent" section.

---

## 0. Rules for the agent (read first)

1. **No backend.** No API routes, no server actions, no database, no auth, no CMS. The site is fully static (`output: 'export'`). All content lives in typed local files under `/data`.
2. **The only dynamic feature is the Contact Us form**, which sends each submission to a Gmail inbox using a client-side email service (EmailJS with the Gmail integration). See section 7.
3. **Reference site:** https://www.y-axis.com/ is a *layout and information-architecture reference only*. Reproduce the structure (top bar, mega-menu, hero tiles, country cards, stats, footer directory). Do **not** copy its text, logos, photos, icons, or map images. Use original placeholder copy, original styling, and free assets (lucide icons, placeholder images, SVG illustrations). Never hotlink assets from y-axis.com.
4. **Brand name:** "Elora Services". All brand values (name, phone, email, WhatsApp, address, socials) come from one file: `src/config/site.ts`. Never hard-code them in components.
5. **Assumed business type:** an overseas careers / immigration / study-abroad consultancy (because the reference is one). If Elora's services differ, only `/data/*.ts` and copy should change, not the architecture.
6. Use **TypeScript strict mode**, **App Router**, **server components by default**; add `"use client"` only for interactive components (mobile menu, mega-menu, tabs, carousel, forms, floating buttons).
7. Everything must be **responsive (mobile-first)**, **accessible (WCAG AA)**, and **Lighthouse ≥ 90** on Performance, Accessibility, Best Practices, SEO.
8. After each phase: run `npm run lint`, `npm run build`, fix all errors, then continue.
9. Ask nothing; when information is missing, use clearly marked placeholders (`TODO_...`) from the content checklist in section 14.

---

## 1. Tech stack

| Concern | Choice |
|---|---|
| Framework | Next.js (latest stable, App Router), React, TypeScript (strict) |
| Styling | Tailwind CSS (latest stable) + CSS variables for design tokens |
| UI primitives | shadcn/ui (Radix) for Accordion, Tabs, Dialog, Sheet, NavigationMenu, Select, Button |
| Icons | `lucide-react` |
| Forms | `react-hook-form` + `zod` + `@hookform/resolvers` |
| Email (no backend) | `@emailjs/browser` (Gmail service) |
| Carousel | `embla-carousel-react` |
| Animation | `framer-motion` (subtle only; respect `prefers-reduced-motion`) |
| Fonts | `next/font/google` (one heading font + one body font) |
| Blog content | Typed TS data files (Phase 2 optional upgrade: local MDX) |
| Hosting | Static export to Vercel, Netlify, Cloudflare Pages, or GitHub Pages |
| Lint/format | ESLint (Next config), Prettier, `prettier-plugin-tailwindcss` |

**`next.config.ts`**

```ts
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",          // fully static
  images: { unoptimized: true }, // required for static export
  trailingSlash: true,
};
export default nextConfig;
```

---

## 2. Site map and routes

```
/                              Home
/about/                        About Elora Services
/destinations/                 All destinations (grid of country cards)
/destinations/[country]/       Country page (canada, australia, germany, uk, uae, europe)
/services/                     All services hub (Migrate, Work, Study, Visit, Business, Coaching)
/services/[slug]/              Service detail (e.g. canada-pr, work-visa-germany, student-visa-uk)
/study/                        Study abroad landing
/work/                         Work abroad landing
/visit/                        Visit visa landing
/coaching/                     Test prep / language coaching (IELTS, PTE, TOEFL, German...)
/eligibility/                  Free eligibility check (lead form, same email pipeline)
/testimonials/                 Success stories and reviews
/blog/                         Blog listing (search + category filter, client-side)
/blog/[slug]/                  Blog post
/contact/                      Contact Us page (the ONLY form that sends email) + offices
/privacy-policy/
/terms-and-conditions/
/refund-policy/
/not-found                     Custom 404
/sitemap.xml  /robots.txt      Generated via app/sitemap.ts and app/robots.ts
```

Dynamic routes use `generateStaticParams()` reading from `/data` so everything is pre-rendered.

**Navigation (header), modelled on the reference:**
`Free Eligibility Check` | `Migrate` | `Work` | `Study` | `Visit` | `Coaching` | `Blog` | `Contact Us` (primary CTA button)

- *Migrate*, *Work*, *Study*, *Visit* open a **mega-menu** on desktop: one column per country, each listing that country's services (PR Visa, Work Visa, Student Visa, Visit Visa...). On mobile this becomes an accordion inside a slide-over Sheet.
- Sticky header; shrinks slightly on scroll.

---

## 3. Project structure

```
elora-services/
├─ public/
│  ├─ images/            (placeholder hero, country, team, testimonial images; WebP/AVIF)
│  ├─ icons/
│  └─ favicon.ico, og-default.jpg
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ about/page.tsx
│  │  ├─ destinations/page.tsx
│  │  ├─ destinations/[country]/page.tsx
│  │  ├─ services/page.tsx
│  │  ├─ services/[slug]/page.tsx
│  │  ├─ study/page.tsx
│  │  ├─ work/page.tsx
│  │  ├─ visit/page.tsx
│  │  ├─ coaching/page.tsx
│  │  ├─ eligibility/page.tsx
│  │  ├─ testimonials/page.tsx
│  │  ├─ blog/page.tsx
│  │  ├─ blog/[slug]/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ privacy-policy/page.tsx
│  │  ├─ terms-and-conditions/page.tsx
│  │  └─ refund-policy/page.tsx
│  ├─ components/
│  │  ├─ layout/     TopBar, Header, MegaMenu, MobileNav, Footer, FooterDirectory,
│  │  │              FloatingActions, ScrollToTop, Breadcrumbs
│  │  ├─ home/       Hero, IntentTiles, PopularDestinations, TrustBanner,
│  │  │              EligibilityStrip, StudyWorkCoachingSection, StatsStrip,
│  │  │              LatestUpdates, AboutSnippet, TestimonialsCarousel,
│  │  │              CareersCTA, FinalCTA
│  │  ├─ shared/     SectionHeading, CountryCard, ServiceCard, ServiceLinkList,
│  │  │              StatCard, TestimonialCard, BlogCard, FAQAccordion, CTAButton,
│  │  │              PageHero, ProcessSteps, ImageWithFallback, Container
│  │  ├─ forms/      ContactForm, EligibilityForm, NewsletterForm, FormField,
│  │  │              FormStatus
│  │  └─ ui/         (shadcn components)
│  ├─ data/
│  │  ├─ navigation.ts
│  │  ├─ countries.ts
│  │  ├─ services.ts
│  │  ├─ stats.ts
│  │  ├─ testimonials.ts
│  │  ├─ faqs.ts
│  │  ├─ blog.ts
│  │  ├─ coaching.ts
│  │  └─ offices.ts
│  ├─ config/site.ts
│  ├─ lib/
│  │  ├─ email.ts          (EmailJS wrapper, the only network call in the app)
│  │  ├─ validators.ts     (zod schemas)
│  │  ├─ seo.ts            (metadata + JSON-LD helpers)
│  │  ├─ rateLimit.ts      (client-side localStorage throttle)
│  │  └─ utils.ts          (cn, formatters)
│  ├─ types/index.ts
│  └─ styles/globals.css
├─ .env.example
├─ next.config.ts
├─ tailwind / postcss config
├─ tsconfig.json
└─ README.md
```

---

## 4. Design system

Define tokens as CSS variables in `globals.css` and map them in the Tailwind theme so a rebrand is a one-file change.

**Suggested palette (original, not the reference's):**

| Token | Value | Use |
|---|---|---|
| `--brand-900` | `#0B1F3A` | Header text, footer background, headings |
| `--brand-600` | `#1D4ED8` | Links, secondary buttons |
| `--accent-500` | `#F26B3A` | Primary CTA buttons, highlights |
| `--accent-600` | `#D9541F` | CTA hover |
| `--surface` | `#FFFFFF` | Cards, page background |
| `--surface-alt` | `#F5F7FB` | Alternating sections |
| `--ink` | `#111827` | Body text |
| `--muted` | `#6B7280` | Secondary text |
| `--border` | `#E5E7EB` | Dividers |
| `--success` / `--danger` | `#16A34A` / `#DC2626` | Form states |

**Typography:** heading font (e.g. Poppins or Plus Jakarta Sans), body font (e.g. Inter). Scale: H1 40–56px, H2 30–40px, H3 22–26px, body 16–18px, line-height 1.6.

**Layout:** container max-width 1280px, 16px side padding on mobile, 24px+ on desktop; 8px spacing grid; section vertical padding 64px mobile / 96px desktop; card radius 16px; soft shadows; buttons radius 999px (pill) for CTAs.

**Breakpoints:** Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).

**Motion:** fade/slide-up on scroll for section headings and cards (≤ 400ms), hover lift on cards, all disabled under `prefers-reduced-motion`.

---

## 5. Data models (`src/types/index.ts`)

```ts
export type NavLink = { label: string; href: string };

export type Country = {
  slug: string;            // "canada"
  name: string;            // "Canada"
  flagEmoji?: string;
  image: string;           // /images/countries/canada.webp
  tagline: string;
  overview: string;        // 2-3 paragraphs placeholder
  services: ServiceRef[];  // links shown in cards, mega menu, footer
  highlights: string[];
  faqs: { q: string; a: string }[];
};

export type ServiceRef = { label: string; href: string };

export type Service = {
  slug: string;            // "canada-pr"
  title: string;
  category: "migrate" | "work" | "study" | "visit" | "business" | "coaching";
  countrySlug?: string;
  summary: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  process: { step: string; description: string }[];
  faqs: { q: string; a: string }[];
};

export type Stat = { label: string; value: number; suffix?: string; icon: string };

export type Testimonial = {
  name: string; role?: string; country?: string; quote: string; avatar?: string; videoUrl?: string;
};

export type BlogPost = {
  slug: string; title: string; excerpt: string; category: string;
  date: string; readTime: string; cover: string; body: string; // markdown or HTML string
};

export type Office = {
  city: string; country: string; address: string; phone: string; email: string; mapUrl?: string;
};
```

**Seed data requirements (placeholder, original copy):**
- `countries.ts`: Canada, Australia, Germany, UK, UAE, Europe, each with 6–9 service links.
- `services.ts`: at least 12 services (e.g. Canada PR, Canada Work Visa, Canada Student Visa, Australia PR, Australia Work Visa, Germany Opportunity Card, Germany Student Visa, UK Skilled Worker, UK Student Visa, UAE Work Visa, UAE Golden Visa, Visit Visa generic).
- `blog.ts`: 6 posts. `testimonials.ts`: 8 entries. `faqs.ts`: 8 general FAQs. `coaching.ts`: IELTS, PTE, TOEFL, CELPIP, OET, Duolingo, German language.
- `offices.ts`: 2–4 placeholder offices.

---

## 6. Components specification

### 6.1 Layout components

| Component | Behaviour / content |
|---|---|
| **TopBar** | Slim dark bar: phone link (`tel:`), WhatsApp link, "Contact Us" link. Hidden on scroll or on very small screens (phone icon only). |
| **Header** | Logo (left), primary nav (center/right), CTA button "Free Eligibility Check" (accent). Sticky with backdrop blur. Active-link highlight. |
| **MegaMenu** | Desktop only. Opens on hover/focus for Migrate / Work / Study / Visit. Grid of country columns, each with heading link + service links. Keyboard accessible (arrow keys, Esc to close). Built on shadcn `NavigationMenu`. |
| **MobileNav** | Hamburger → `Sheet` from right. Accordion groups per section, large tap targets, CTA at bottom. Locks body scroll. |
| **Footer** | 4 zones, top to bottom: (1) CTA band, (2) link columns: About Us, Services, Blog/Resources, Legal, (3) contact blocks per office/country with phone, email, address, (4) social icons + newsletter + copyright. |
| **FooterDirectory** | SEO link directory like the reference: labelled rows ("PR Visa:", "Work Visas:", "Student Visas:", "Visit Visas:", "Coaching:") with inline pipe-separated links, generated from `/data`. Collapsible on mobile. |
| **FloatingActions** | Fixed bottom-right: WhatsApp button (`wa.me` link with prefilled message) and scroll-to-top. Fixed bottom-left (mobile only): "Call now". |
| **Breadcrumbs** | On all inner pages; also outputs BreadcrumbList JSON-LD. |

### 6.2 Home page sections (in order)

1. **Hero:** headline, subheading, primary CTA ("Check My Eligibility") + secondary CTA ("Talk to an Expert"), background image/gradient, trust chips (e.g. "Since 20XX", "50+ experts"). Right side: compact illustration or image.
2. **IntentTiles ("What can we do for you today?"):** four large tiles: **Study, Migrate, Work, Visit** (icon, short line, arrow link) plus a fifth tile "Don't know what to do? Get free counselling" that links to `/contact/`.
3. **PopularDestinations:** tabbed or card grid for Canada, Australia, Germany, Europe, UK, UAE. Each card: image/map, country name (link), 6–9 service links with arrow icons. Mobile: horizontal snap carousel.
4. **TrustBanner:** "The Elora Trust Standard" style band with 3 principles (ethical counselling, disciplined execution, clear value), image, CTA "Free Consultation".
5. **EligibilityStrip:** headline "Check your eligibility instantly" + country chips linking to `/eligibility/?country=canada` etc.
6. **StudyWorkCoachingSection:** three alternating image/text blocks.
   - *Study:* audience chips (School students, Graduates, Professionals, Parents).
   - *Work:* link list (Work in Europe, Resume Writing, LinkedIn Optimization, Why choose us).
   - *Coaching:* test chips (IELTS, PTE, TOEFL, CELPIP, OET, Duolingo, Foreign Languages) + "Register for free demo" CTA.
7. **StatsStrip:** four animated counters (Successful applicants, People counselled, Years of experience, Offices). Count-up on first view.
8. **LatestUpdates:** tabs (News / Blog / Jobs Blog) showing 3–4 `BlogCard`s each, "See all" link.
9. **AboutSnippet:** 1–2 paragraph "Why choose Elora Services" with "Learn more" link.
10. **TestimonialsCarousel:** Embla carousel of `TestimonialCard`s, autoplay (pausable), "View all testimonials".
11. **CareersCTA:** "Join our team of experts" band.
12. **FinalCTA:** compact contact form teaser or button band leading to `/contact/`.

### 6.3 Shared components

`SectionHeading` (eyebrow, title, subtitle, align), `CountryCard`, `ServiceCard`, `ServiceLinkList`, `StatCard` (count-up), `TestimonialCard`, `BlogCard`, `FAQAccordion` (shadcn Accordion + FAQPage JSON-LD), `CTAButton` (variants: primary/secondary/ghost, optional icon), `PageHero` (title, breadcrumb, background), `ProcessSteps` (numbered timeline), `ImageWithFallback`, `Container`.

### 6.4 Inner pages (composition)

- **Destination `[country]`:** PageHero → overview → services grid → highlights → ProcessSteps → FAQAccordion → CTA band with contact link.
- **Service `[slug]`:** PageHero → summary + sticky side card ("Talk to an expert" with phone/WhatsApp/contact link) → benefits → eligibility → documents → ProcessSteps → FAQAccordion → related services.
- **Study / Work / Visit / Coaching:** landing layout with audience sections, service lists, FAQs, CTA.
- **About:** story, mission/values, stats, team grid (placeholders), offices, CTA.
- **Testimonials:** grid of cards + video thumbnails (YouTube embeds loaded lazily via click-to-load).
- **Blog:** search input + category chips, client-side filtering over `blog.ts`; post page with reading time, share links, related posts.
- **Eligibility:** `EligibilityForm` (country, visa type, age, education, experience, language score, name, email, phone). Sent through the same EmailJS pipeline (`form_type: "eligibility"`). Optional: simple client-side indicative points calculator for Canada/Australia, clearly labelled "indicative only".
- **Contact:** two-column: form (left) + contact details, office list, embedded map link (no iframe API keys; use a plain Google Maps link or a lazy iframe) (right).

---

## 7. Contact form → Gmail (no backend)

### 7.1 Approach

Use **EmailJS** (`@emailjs/browser`). The browser calls EmailJS directly; EmailJS sends the email through the company's connected **Gmail** account to the inbox where queries should land. No server code is required.

> Why not a Next.js API route + Nodemailer? That is a backend. The requirement is "no backend", so a client-side email service is used instead.
> Fallback if EmailJS is unsuitable: **Web3Forms** (or Formspree), which accepts a plain `fetch` POST from the browser and forwards to Gmail. Keep the same `lib/email.ts` interface so it can be swapped.

### 7.2 One-time setup (human steps; document in README)

1. Create a free EmailJS account.
2. **Email Services → Add New Service → Gmail**, connect the Gmail account that will receive queries. Copy the **Service ID**.
3. **Email Templates → Create**: 
   - *To Email:* the Gmail address that should receive queries.
   - *Reply-To:* `{{from_email}}` (so replying goes to the customer).
   - *Subject:* `[Elora Website] {{form_type}} enquiry from {{from_name}}`
   - *Body* uses: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{country_interest}}`, `{{service}}`, `{{message}}`, `{{page_source}}`, `{{submitted_at}}`.
   - Copy the **Template ID**.
4. **Account → General:** copy the **Public Key**.
5. In EmailJS security settings, restrict allowed origins to the production domain (and `localhost` for dev); enable the reCAPTCHA option if desired.
6. Free-tier limits apply (monthly email cap); mention in README.

### 7.3 Environment variables (`.env.example`)

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

(These are public by design in a no-backend setup; the origin allow-list and spam controls below are the protection.)

### 7.4 `lib/email.ts` contract

```ts
export type EnquiryPayload = {
  form_type: "contact" | "eligibility";
  from_name: string;
  from_email: string;
  phone: string;
  country_interest?: string;
  service?: string;
  message: string;
  page_source: string;     // window.location.pathname
  submitted_at: string;    // ISO string
};
export async function sendEnquiry(payload: EnquiryPayload): Promise<{ ok: boolean; error?: string }>;
```

Implementation: `emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, { publicKey })` wrapped in try/catch, returning a normalized result. Never log personal data to the console in production.

### 7.5 ContactForm spec

**Fields:**
| Field | Rules |
|---|---|
| Full name | required, 2–80 chars |
| Email | required, valid email |
| Phone | required, 7–15 digits, allow `+`, spaces, dashes |
| Country of interest | select (Canada, Australia, Germany, UK, UAE, Europe, Other) |
| Service | select (Migrate/PR, Work, Study, Visit, Business, Coaching, Other) |
| Message | required, 10–1000 chars |
| Consent checkbox | required ("I agree to be contacted and accept the Privacy Policy") |
| Honeypot (hidden) | must be empty |

**Behaviour:**
- Validation with zod + react-hook-form, inline error messages, `aria-invalid` and `aria-describedby`.
- Submit button shows spinner and is disabled while sending.
- **Anti-spam (client-side):** hidden honeypot field; minimum time-on-form check (reject if submitted < 3 seconds after mount); localStorage throttle (max 1 submission per 60 seconds, max 5 per day); optional reCAPTCHA via EmailJS settings.
- **States:** idle → submitting → success (green confirmation panel, form reset, "We'll reply within 24 hours") or error (red message with fallback: "Please call us at {phone} or WhatsApp us" plus a retry button).
- Success state should also push a `dataLayer`/analytics event if analytics is later added (leave a no-op hook).
- Fully keyboard accessible; focus moves to the status message after submit (`role="status"`, `aria-live="polite"`).
- Sanitize: trim whitespace, strip HTML tags from text fields before sending.

`EligibilityForm` and `NewsletterForm` reuse the same `sendEnquiry` with `form_type` set accordingly (newsletter can send a minimal payload).

---

## 8. SEO, metadata, and analytics

- `lib/seo.ts` exports `buildMetadata({ title, description, path, image })`; every page sets `metadata` / `generateMetadata`.
- Title template: `%s | Elora Services`. Unique description per page (150–160 chars).
- Open Graph + Twitter card tags; default OG image in `/public`.
- JSON-LD: `Organization` + `WebSite` in root layout; `BreadcrumbList` on inner pages; `FAQPage` where FAQs render; `Article` on blog posts; `LocalBusiness` on Contact.
- `app/sitemap.ts` lists all static + dynamic routes; `app/robots.ts` allows all and points to sitemap.
- Semantic HTML (one `h1` per page, landmark roles), descriptive `alt` text, canonical URLs.
- Analytics: leave a commented, optional `<Analytics />` placeholder (GA4 or Plausible) behind an env flag. Do not add trackers by default.

---

## 9. Accessibility and performance requirements

- Colour contrast ≥ 4.5:1 for text; visible focus rings on all interactive elements; skip-to-content link.
- Mega-menu, tabs, accordion, carousel, and dialogs follow WAI-ARIA patterns (shadcn/Radix handles most; verify).
- Carousel: pause on hover/focus, controls with accessible names, no autoplay under reduced motion.
- Images: `next/image` with explicit width/height, `priority` only for the hero, WebP/AVIF, lazy-load everything else.
- Fonts via `next/font` with `display: swap`; no layout shift (CLS < 0.1).
- Keep JS lean: server components for content, dynamic-import heavy client pieces (carousel, framer-motion sections).
- No third-party scripts loaded until needed (YouTube embeds are click-to-load).

---

## 10. Implementation phases (execute in order)

### Phase 1: Project setup
**Tasks**
- `npx create-next-app@latest elora-services --ts --tailwind --eslint --app --src-dir --import-alias "@/*"`
- Install: `lucide-react react-hook-form zod @hookform/resolvers @emailjs/browser embla-carousel-react framer-motion clsx tailwind-merge`; init shadcn/ui and add: button, input, textarea, select, checkbox, label, accordion, tabs, sheet, navigation-menu, dialog, badge, card.
- Configure `next.config.ts` (static export), Prettier, ESLint, absolute imports, fonts, `globals.css` tokens.
- Create `config/site.ts`, `types/index.ts`, empty `data/` files with typed exports, `.env.example`, README skeleton.

**Done when:** `npm run dev` and `npm run build` succeed; tokens and fonts visible on a test page.

### Phase 2: Layout shell
**Tasks:** TopBar, Header, MegaMenu, MobileNav, Footer (with FooterDirectory), FloatingActions, Breadcrumbs, `layout.tsx` wiring, skip link, 404 page.

**Done when:** every nav item routes (stub pages allowed); mega-menu and mobile sheet fully keyboard-operable; layout correct at 360 / 768 / 1280 px.

### Phase 3: Shared components and seed data
**Tasks:** build all shared components in 6.3; fill all `/data` files with original placeholder content per section 5.

**Done when:** a temporary `/styleguide` page (remove before release) renders every shared component with seed data without errors.

### Phase 4: Home page
**Tasks:** implement all 12 sections from 6.2 using seed data; add scroll animations; counters; carousel; tabs.

**Done when:** Home matches the section order, is fully responsive, and passes Lighthouse targets locally.

### Phase 5: Contact form and email pipeline
**Tasks:** `lib/validators.ts`, `lib/email.ts`, `lib/rateLimit.ts`, `FormField`, `FormStatus`, `ContactForm`, `/contact` page with offices; write README section for EmailJS setup (7.2).

**Done when:** with real EmailJS env vars, a test submission arrives in the target Gmail inbox with all fields populated and Reply-To set to the sender; validation, honeypot, throttle, success and error states all verified manually; without env vars the form shows a friendly configuration error in dev and never crashes.

### Phase 6: Destination and service pages
**Tasks:** `/destinations`, `/destinations/[country]`, `/services`, `/services/[slug]` with `generateStaticParams`, related-services logic, FAQ accordion, sticky side CTA card, JSON-LD.

**Done when:** all seeded countries and services build as static pages, with correct breadcrumbs, metadata, and working internal links (no 404s).

### Phase 7: Remaining pages
**Tasks:** About, Study, Work, Visit, Coaching, Eligibility (with `EligibilityForm`, optional indicative calculator), Testimonials, Blog list + post, legal pages (placeholder legal text clearly marked "to be reviewed by the business").

**Done when:** every route in section 2 exists, renders, and has unique metadata.

### Phase 8: SEO, QA, and hardening
**Tasks:** `sitemap.ts`, `robots.ts`, JSON-LD everywhere listed in section 8, OG image, favicon set; broken-link check; accessibility audit (axe); Lighthouse pass; cross-browser check (Chrome, Safari, Firefox, mobile Safari, Chrome Android); remove `/styleguide`.

**Done when:** QA checklist in section 12 is fully ticked.

### Phase 9: Deployment
**Tasks:** deploy the `out/` static build (Vercel/Netlify/Cloudflare Pages); set the three `NEXT_PUBLIC_EMAILJS_*` env vars and `NEXT_PUBLIC_SITE_URL` in the host; add the production domain to EmailJS allowed origins; connect custom domain + HTTPS; smoke-test the live contact form.

**Done when:** production URL serves all pages over HTTPS and a live form submission reaches Gmail.

### Phase 10 (optional, later)
Local MDX blog, multi-language switcher (hi, pa, etc.) via route segments, lightweight analytics, cookie banner if analytics is added, Lottie/illustrated hero.

---

## 11. Scripts (package.json)

```
"dev": "next dev",
"build": "next build",
"start": "npx serve out",
"lint": "next lint",
"format": "prettier --write ."
```

---

## 12. QA checklist

- [ ] All pages render with no console errors or hydration warnings
- [ ] No horizontal scroll at 320 px width
- [ ] Mega-menu, mobile nav, tabs, accordion, carousel work with keyboard only
- [ ] All images have `alt`; no layout shift on load
- [ ] Contact form: required-field errors, invalid email/phone, honeypot rejection, rapid double-submit blocked, success and failure messages, email received in Gmail with correct fields
- [ ] Eligibility and newsletter forms reach Gmail with correct `form_type`
- [ ] Every internal link resolves (no 404); external links use `rel="noopener noreferrer"`
- [ ] Unique `<title>` and meta description per page; sitemap lists every route
- [ ] Lighthouse ≥ 90 on all four categories (mobile) for Home, a Service page, and Contact
- [ ] No y-axis.com text, images, or hotlinked assets anywhere in the repo
- [ ] Brand values only come from `config/site.ts`
- [ ] `.env.example` complete; README explains setup, EmailJS configuration, and deployment

---

## 13. Definition of done

The site builds to a static `out/` folder, deploys with no server, matches the reference's structure (top bar, mega-menu, intent tiles, country cards, stats, updates, testimonials, rich footer directory) with original design and content, and the Contact Us form delivers every enquiry to the configured Gmail inbox using only client-side code.

---

## 14. Content and asset checklist (owner supplies; use `TODO_` placeholders until then)

| Item | Placeholder key |
|---|---|
| Company description, founding year, team size, office count | `TODO_ABOUT` |
| Logo (SVG/PNG, light + dark) and favicon | `TODO_LOGO` |
| Brand colours and fonts (if different from section 4) | `TODO_BRAND` |
| Phone numbers, WhatsApp number, email addresses | `TODO_CONTACT` |
| Receiving Gmail address and EmailJS IDs | `TODO_EMAILJS` |
| Office addresses and map links | `TODO_OFFICES` |
| Final list of services and destinations | `TODO_SERVICES` |
| Real testimonials (with permission) and success numbers | `TODO_PROOF` |
| Blog posts and images | `TODO_BLOG` |
| Social media URLs | `TODO_SOCIALS` |
| Privacy Policy, Terms, Refund Policy text | `TODO_LEGAL` |
| Production domain name | `TODO_DOMAIN` |
