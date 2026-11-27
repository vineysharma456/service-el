import type { NavLink, NavMegaItem } from "@/src/types";

export const topBarLinks: NavLink[] = [
  { label: "Contact Us", href: "/contact/" },
];

export const primaryNav: NavLink[] = [
  { label: "Free Eligibility Check", href: "/eligibility/" },
  { label: "Migrate", href: "/services/?cat=migrate" },
  { label: "Work", href: "/work/" },
  { label: "Study", href: "/study/" },
  { label: "Visit", href: "/visit/" },
  { label: "Coaching", href: "/coaching/" },
  { label: "Blog", href: "/blog/" },
];

export const megaMenuItems: NavMegaItem[] = [
  {
    label: "Migrate",
    href: "/services/?cat=migrate",
    trigger: "migrate",
    columns: [
      {
        country: "Canada",
        href: "/destinations/canada/",
        links: [
          { label: "Canada PR Visa", href: "/services/canada-pr/" },
          { label: "Express Entry", href: "/services/canada-express-entry/" },
          { label: "PNP Programs", href: "/services/canada-pnp/" },
        ],
      },
      {
        country: "Australia",
        href: "/destinations/australia/",
        links: [
          { label: "Australia PR", href: "/services/australia-pr/" },
          { label: "Skilled Migration", href: "/services/australia-skilled/" },
          { label: "Partner Visa", href: "/services/australia-partner/" },
        ],
      },
      {
        country: "Germany",
        href: "/destinations/germany/",
        links: [
          { label: "Germany Opportunity Card", href: "/services/germany-opportunity-card/" },
          { label: "Germany Job Seeker Visa", href: "/services/germany-job-seeker/" },
          { label: "Germany PR", href: "/services/germany-pr/" },
        ],
      },
      {
        country: "UK",
        href: "/destinations/uk/",
        links: [
          { label: "UK Skilled Worker Visa", href: "/services/uk-skilled-worker/" },
          { label: "UK ILR", href: "/services/uk-ilr/" },
        ],
      },
    ],
  },
  {
    label: "Work",
    href: "/work/",
    trigger: "work",
    columns: [
      {
        country: "Canada",
        href: "/destinations/canada/",
        links: [
          { label: "Canada Work Visa", href: "/services/canada-work-visa/" },
          { label: "LMIA Jobs", href: "/services/canada-lmia/" },
        ],
      },
      {
        country: "Germany",
        href: "/destinations/germany/",
        links: [
          { label: "Germany Work Visa", href: "/services/germany-work-visa/" },
          { label: "Opportunity Card", href: "/services/germany-opportunity-card/" },
        ],
      },
      {
        country: "UAE",
        href: "/destinations/uae/",
        links: [
          { label: "UAE Work Visa", href: "/services/uae-work-visa/" },
          { label: "UAE Golden Visa", href: "/services/uae-golden-visa/" },
        ],
      },
      {
        country: "Europe",
        href: "/destinations/europe/",
        links: [
          { label: "Work in Europe", href: "/services/work-in-europe/" },
          { label: "Job Seeker Visas", href: "/services/job-seeker-europe/" },
        ],
      },
    ],
  },
  {
    label: "Study",
    href: "/study/",
    trigger: "study",
    columns: [
      {
        country: "Canada",
        href: "/destinations/canada/",
        links: [
          { label: "Canada Student Visa", href: "/services/canada-student-visa/" },
          { label: "Post-Graduate Work Permit", href: "/services/canada-pgwp/" },
        ],
      },
      {
        country: "Australia",
        href: "/destinations/australia/",
        links: [
          { label: "Australia Student Visa", href: "/services/australia-student-visa/" },
        ],
      },
      {
        country: "Germany",
        href: "/destinations/germany/",
        links: [
          { label: "Germany Student Visa", href: "/services/germany-student-visa/" },
          { label: "German Language Courses", href: "/coaching/" },
        ],
      },
      {
        country: "UK",
        href: "/destinations/uk/",
        links: [
          { label: "UK Student Visa", href: "/services/uk-student-visa/" },
        ],
      },
    ],
  },
  {
    label: "Visit",
    href: "/visit/",
    trigger: "visit",
    columns: [
      {
        country: "Canada",
        href: "/destinations/canada/",
        links: [{ label: "Canada Visit Visa", href: "/services/canada-visit-visa/" }],
      },
      {
        country: "Australia",
        href: "/destinations/australia/",
        links: [{ label: "Australia Visit Visa", href: "/services/australia-visit-visa/" }],
      },
      {
        country: "Europe / Schengen",
        href: "/destinations/europe/",
        links: [{ label: "Schengen Visa", href: "/services/schengen-visa/" }],
      },
      {
        country: "UAE",
        href: "/destinations/uae/",
        links: [{ label: "UAE Visit Visa", href: "/services/uae-visit-visa/" }],
      },
    ],
  },
];
