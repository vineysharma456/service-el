import type { Country } from "@/src/types";

export const countries: Country[] = [
  {
    slug: "canada",
    name: "Canada",
    flagEmoji: "🇨🇦",
    image: "/images/countries/canada.svg",
    tagline: "World's top immigration-friendly destination",
    overview:
      "Canada consistently ranks as one of the most welcoming countries for skilled immigrants. With a robust points-based immigration system, diverse provincial nominee programs, and a high quality of life, Canada offers a clear pathway to permanent residency and citizenship.\n\nFrom the vibrant cities of Toronto and Vancouver to the thriving tech hubs of Calgary and Ottawa, Canada's economy actively seeks skilled professionals across healthcare, IT, engineering, and skilled trades.",
    services: [
      { label: "Canada PR Visa", href: "/services/canada-pr/" },
      { label: "Express Entry", href: "/services/canada-express-entry/" },
      { label: "Provincial Nominee Program", href: "/services/canada-pnp/" },
      { label: "Canada Work Visa", href: "/services/canada-work-visa/" },
      { label: "Canada Student Visa", href: "/services/canada-student-visa/" },
      { label: "Post-Graduate Work Permit", href: "/services/canada-pgwp/" },
      { label: "Canada Visit Visa", href: "/services/canada-visit-visa/" },
      { label: "LMIA Jobs", href: "/services/canada-lmia/" },
    ],
    highlights: [
      "No age limit on PR applications under most streams",
      "Universal healthcare for permanent residents",
      "Path to citizenship in as little as 3 years",
      "Family sponsorship opportunities",
      "World-class universities and colleges",
      "Multicultural society and high standard of living",
    ],
    faqs: [
      {
        q: "What is Express Entry?",
        a: "Express Entry is Canada's flagship immigration management system for three federal economic programs. Candidates create profiles and are ranked using the Comprehensive Ranking System (CRS); the highest-ranking candidates receive Invitations to Apply (ITAs) for PR.",
      },
      {
        q: "How long does it take to get Canada PR?",
        a: "Most Express Entry applicants receive a decision within six months of applying. PNP streams may take 12–18 months depending on the province.",
      },
      {
        q: "Do I need a job offer to apply for Canada PR?",
        a: "A job offer is not mandatory but adds significant CRS points, improving your chances of receiving an ITA.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    flagEmoji: "🇦🇺",
    image: "/images/countries/australia.svg",
    tagline: "Sun, opportunity, and a world-class lifestyle",
    overview:
      "Australia's points-based General Skilled Migration (GSM) program attracts professionals from across the globe. The country offers a high minimum wage, excellent public services, and an outstanding natural environment.\n\nAustralia's Skilled Occupation Lists are regularly updated to reflect labour market demands, making it one of the most responsive immigration destinations for qualified workers in IT, healthcare, engineering, and construction.",
    services: [
      { label: "Australia PR", href: "/services/australia-pr/" },
      { label: "Skilled Migration (189/190)", href: "/services/australia-skilled/" },
      { label: "Australia Work Visa", href: "/services/australia-work-visa/" },
      { label: "Australia Student Visa", href: "/services/australia-student-visa/" },
      { label: "Partner Visa", href: "/services/australia-partner/" },
      { label: "Australia Visit Visa", href: "/services/australia-visit-visa/" },
    ],
    highlights: [
      "Subclass 189 — independent points-tested visa",
      "Subclass 190 — state-nominated pathway",
      "One of the world's highest minimum wages",
      "Pathway to Australian citizenship after 4 years",
      "Strong demand for healthcare and IT professionals",
    ],
    faqs: [
      {
        q: "What is the minimum points required for Australian PR?",
        a: "The minimum pass mark for a SkillSelect invitation is typically 65 points, though competitive candidates often have 85+ points.",
      },
      {
        q: "What is the difference between Subclass 189 and 190?",
        a: "Subclass 189 is an independent visa with no requirement for state nomination. Subclass 190 requires a state or territory nomination and awards 5 extra points.",
      },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    flagEmoji: "🇩🇪",
    image: "/images/countries/germany.svg",
    tagline: "Europe's economic powerhouse welcomes global talent",
    overview:
      "Germany's new Opportunity Card (Chancenkarte) has opened doors for skilled workers without a prior job offer. Combined with one of Europe's strongest economies, excellent social security, and free or low-cost university education, Germany is a top choice for ambitious professionals and students.\n\nFrom the automotive industry to cutting-edge startups, Germany actively recruits internationally and offers a clear pathway to permanent residency and citizenship.",
    services: [
      { label: "Germany Opportunity Card", href: "/services/germany-opportunity-card/" },
      { label: "Germany Work Visa", href: "/services/germany-work-visa/" },
      { label: "Germany Job Seeker Visa", href: "/services/germany-job-seeker/" },
      { label: "Germany Student Visa", href: "/services/germany-student-visa/" },
      { label: "Germany PR (Niederlassungserlaubnis)", href: "/services/germany-pr/" },
      { label: "German Language Courses", href: "/coaching/" },
    ],
    highlights: [
      "Opportunity Card — no job offer needed to enter and search",
      "Free or affordable university tuition",
      "Strong demand in IT, engineering, and healthcare",
      "PR eligibility after 2–4 years of employment",
      "Gateway to Schengen Area travel",
    ],
    faqs: [
      {
        q: "What is the Germany Opportunity Card?",
        a: "The Chancenkarte (Opportunity Card) allows qualified non-EU nationals to enter Germany for up to one year to search for work, without a prior job offer. Points are awarded for qualifications, language skills, and experience.",
      },
      {
        q: "Is German language required for a work visa?",
        a: "For many skilled-worker positions, especially in IT, English may be sufficient. However, B1 or B2 German proficiency significantly improves your prospects and is required for certain sectors like healthcare.",
      },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flagEmoji: "🇬🇧",
    image: "/images/countries/uk.svg",
    tagline: "Global hub of education, finance, and culture",
    overview:
      "The UK's post-Brexit points-based immigration system has created structured pathways for skilled workers, students, and investors. The Skilled Worker visa route is now one of the most popular, covering roles across healthcare, IT, finance, and hospitality.\n\nThe UK's world-renowned universities continue to attract students from every corner of the globe, with the Graduate Route allowing graduates to work in the UK for up to 2–3 years after completing their degree.",
    services: [
      { label: "UK Skilled Worker Visa", href: "/services/uk-skilled-worker/" },
      { label: "UK Student Visa", href: "/services/uk-student-visa/" },
      { label: "UK ILR (Indefinite Leave to Remain)", href: "/services/uk-ilr/" },
      { label: "UK Visit Visa", href: "/services/uk-visit-visa/" },
    ],
    highlights: [
      "Post-study Graduate Route visa (2–3 years)",
      "NHS work opportunities for healthcare professionals",
      "World-class universities (Oxford, Cambridge, Imperial)",
      "ILR eligibility after 5 years of continuous residence",
      "Path to British citizenship after 6 years",
    ],
    faqs: [
      {
        q: "What are the salary requirements for the UK Skilled Worker visa?",
        a: "The general salary threshold is £38,700 per year (as of 2024), though lower thresholds apply for shortage occupations and new entrants to the job market.",
      },
      {
        q: "Can I bring my family on a UK Skilled Worker visa?",
        a: "Yes, dependants (spouse/partner and children under 18) can accompany you on a UK Skilled Worker visa.",
      },
    ],
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    flagEmoji: "🇦🇪",
    image: "/images/countries/uae.svg",
    tagline: "Zero tax, global careers, and a vibrant lifestyle",
    overview:
      "The UAE — particularly Dubai and Abu Dhabi — has emerged as one of the world's most attractive destinations for professionals. With zero personal income tax, a cosmopolitan lifestyle, and a rapidly diversifying economy, the UAE appeals to ambitious workers across finance, technology, healthcare, and hospitality.\n\nThe UAE Golden Visa programme offers long-term residency to investors, skilled professionals, students, and entrepreneurs, reducing dependence on employer sponsorship.",
    services: [
      { label: "UAE Work Visa", href: "/services/uae-work-visa/" },
      { label: "UAE Golden Visa", href: "/services/uae-golden-visa/" },
      { label: "UAE Visit Visa", href: "/services/uae-visit-visa/" },
      { label: "UAE Business Setup", href: "/services/uae-business/" },
    ],
    highlights: [
      "Zero personal income tax",
      "Golden Visa — 10-year renewable residency",
      "World-class infrastructure and healthcare",
      "Strategic location between East and West",
      "Diverse, multicultural work environment",
    ],
    faqs: [
      {
        q: "What is the UAE Golden Visa?",
        a: "The UAE Golden Visa is a long-term residence visa (5 or 10 years, renewable) for investors, entrepreneurs, outstanding students, and specialised talents in fields such as science, arts, healthcare, and IT.",
      },
      {
        q: "Do I need a job offer to get a UAE work visa?",
        a: "Yes, the standard UAE work visa (employment visa) requires a job offer from a UAE-registered company. However, some free zones offer freelance permits.",
      },
    ],
  },
  {
    slug: "europe",
    name: "Europe",
    flagEmoji: "🇪🇺",
    image: "/images/countries/europe.svg",
    tagline: "Explore 27 nations, one Schengen dream",
    overview:
      "Europe encompasses 27 EU member states and over 40 countries, each offering unique immigration pathways. From the tech corridors of Amsterdam and Berlin to the sun-drenched coast of Portugal and Spain, Europe provides diverse options for skilled workers, students, and entrepreneurs.\n\nSchengen Area membership allows free movement across most of Europe once you have residency in one member state. Many countries offer special digital nomad visas, start-up visas, and job-seeker visas, making Europe one of the most accessible regions for global talent.",
    services: [
      { label: "Schengen Visit Visa", href: "/services/schengen-visa/" },
      { label: "Work in Europe", href: "/services/work-in-europe/" },
      { label: "Europe Job Seeker Visa", href: "/services/job-seeker-europe/" },
      { label: "Germany Opportunity Card", href: "/services/germany-opportunity-card/" },
      { label: "Germany Student Visa", href: "/services/germany-student-visa/" },
      { label: "Portugal D7 Visa", href: "/services/portugal-d7/" },
    ],
    highlights: [
      "Schengen Area free movement across 26 countries",
      "Germany's Opportunity Card for job seekers",
      "Portugal's affordable cost of living and D7 visa",
      "World-class public universities with low tuition fees",
      "Strong labour protections and workers' rights",
    ],
    faqs: [
      {
        q: "What is a Schengen visa?",
        a: "A Schengen visa allows entry and free movement within 26 European countries for up to 90 days within any 180-day period. It is not a work or residence permit.",
      },
      {
        q: "Which European country is easiest to immigrate to?",
        a: "Germany, Portugal, and the Netherlands are frequently cited as the most accessible for skilled workers. The right choice depends on your profession, qualifications, and language skills.",
      },
    ],
  },
];

export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}
