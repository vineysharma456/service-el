import type { BlogPost } from "@/src/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "canada-express-entry-draw-2026",
    title: "Canada Express Entry Draws in 2026: What You Need to Know",
    excerpt:
      "IRCC has resumed category-based selection draws alongside all-program draws. Here's what the latest CRS cutoffs mean for your profile.",
    category: "Canada",
    date: "2026-11-10",
    readTime: "5 min read",
    cover: "/images/blog/canada-express-entry.svg",
    body: "<p>Canada's Express Entry system continues to issue Invitations to Apply (ITAs) through a mix of all-program draws and category-based draws targeting specific occupations in healthcare, STEM, trades, and French-language proficiency.</p><p>Recent all-program draws have seen CRS cutoffs around 480–510 points, while category-based draws can dip lower for targeted occupations. If your score is below the all-program threshold, check whether your NOC code falls into a priority category.</p><p><strong>Key tips:</strong></p><ul><li>Improve your language score — each band increase in IELTS can add 10–40 CRS points.</li><li>A provincial nomination adds 600 points, essentially guaranteeing an ITA.</li><li>French language skills open the French-language and bilingual draws with significantly lower cutoffs.</li></ul>",
  },
  {
    slug: "germany-opportunity-card-guide",
    title: "Germany Opportunity Card: Your Complete 2026 Guide",
    excerpt:
      "The Chancenkarte allows skilled workers to enter Germany and job-hunt without a prior offer. Here's how to calculate your points and apply.",
    category: "Germany",
    date: "2026-10-22",
    readTime: "7 min read",
    cover: "/images/blog/germany-opportunity-card.svg",
    body: "<p>Germany introduced the Chancenkarte (Opportunity Card) under the Skilled Immigration Act 2023. It is now one of the most accessible pathways for non-EU professionals to enter Germany and find work.</p><p><strong>Points breakdown:</strong></p><ul><li>Recognised foreign qualification: 3 points</li><li>German language skills (A2+): 1 point</li><li>English language skills (B2+): 1 point</li><li>Prior work experience in Germany: 1 point</li><li>Prior study in Germany: 1 point</li><li>Close relatives in Germany: 1 point</li><li>Age under 35: 1 point</li></ul><p>You need a minimum of 6 points and a recognised qualification to be eligible.</p>",
  },
  {
    slug: "ielts-score-for-canada-australia",
    title: "IELTS Scores Required for Canada and Australia PR in 2026",
    excerpt:
      "Language scores are one of the most controllable factors in your immigration profile. Here's exactly what you need and how to get there.",
    category: "IELTS",
    date: "2026-10-05",
    readTime: "4 min read",
    cover: "/images/blog/ielts-scores.svg",
    body: "<p>Your IELTS score has an outsized impact on your immigration profile. For Canada Express Entry, achieving CLB 10 (IELTS 8.0 in each band) adds up to 160 more CRS points compared to CLB 7 (IELTS 6.0). That difference is often the gap between receiving an ITA and waiting indefinitely in the pool.</p><p>For Australia's General Skilled Migration, most categories require Competent English (IELTS 6.0 in each band). Proficient English (7.0) adds 10 points; Superior English (8.0) adds 20 points.</p><p><strong>Practical tips to improve your score:</strong></p><ul><li>Take a structured preparation course (Elevora's IELTS coaching achieves average improvement of 1–1.5 bands)</li><li>Practice under timed exam conditions</li><li>Focus on your weakest band</li><li>Consider the IELTS Online test for more flexible scheduling</li></ul>",
  },
  {
    slug: "study-in-germany-free-tuition",
    title: "Study in Germany: How to Access Free University Education",
    excerpt:
      "Public universities in Germany charge little to no tuition. Here's how international students can access this world-class education system.",
    category: "Germany",
    date: "2026-09-18",
    readTime: "6 min read",
    cover: "/images/blog/germany-study.svg",
    body: "<p>Germany's public universities (Staatliche Universitäten) charge no tuition fees for most undergraduate and graduate programs — including for international students. You pay only a semester contribution of €150–€400 that covers administrative costs and often includes a public transport pass.</p><p>To study in Germany:</p><ol><li>Choose a program — over 1,500 English-taught programs are available for international students</li><li>Apply via uni-assist.de or directly to the university</li><li>Open a blocked account (Sperrkonto) with €11,208 to demonstrate financial resources</li><li>Apply for a German Student Visa at the embassy</li></ol>",
  },
  {
    slug: "uae-golden-visa-eligibility",
    title: "Who Qualifies for the UAE Golden Visa in 2026?",
    excerpt:
      "The UAE has expanded its Golden Visa categories. Find out if you qualify for this 10-year renewable residency.",
    category: "UAE",
    date: "2026-08-30",
    readTime: "5 min read",
    cover: "/images/blog/uae-golden-visa.svg",
    body: "<p>The UAE Golden Visa program has been expanded significantly since its launch in 2019. The 10-year renewable residency is now accessible to a much broader set of professionals, investors, and students.</p><p><strong>Who qualifies?</strong></p><ul><li>Real estate investors (AED 2 million+)</li><li>Business investors and entrepreneurs with approved projects</li><li>Specialised talents in science, medicine, art, culture, sports, and digital technology</li><li>Doctors and healthcare professionals</li><li>Top students and graduates</li><li>Humanitarian pioneers</li></ul><p>The key advantage is independence from employer sponsorship — Golden Visa holders can live, work, and study in the UAE without needing a company to sponsor their residency.</p>",
  },
  {
    slug: "australia-skilled-migration-2026",
    title: "Australia Skilled Migration: Occupation Lists & Demand in 2026",
    excerpt:
      "Australia's skills shortage continues to drive migration. Find out which occupations are in demand and how to maximise your points.",
    category: "Australia",
    date: "2026-08-12",
    readTime: "5 min read",
    cover: "/images/blog/australia-skilled.svg",
    body: "<p>Australia's Department of Home Affairs regularly updates its Skilled Occupation Lists (SOL/MLTSSL/STSOL) to reflect the country's labour market needs. In 2026, the strongest demand continues in:</p><ul><li>Healthcare (nurses, GPs, allied health professionals)</li><li>ICT (software engineers, cybersecurity specialists, data scientists)</li><li>Engineering (civil, mechanical, electrical)</li><li>Construction and trades</li><li>Education</li></ul><p>The points test for Australia PR maxes out at 130 points. The average successful applicant scores 90–105 points. Here's how to stack up your profile:</p><ul><li>Age 25–32: 30 points</li><li>PhD + Australian study: up to 25 education points</li><li>IELTS 8.0+ (Superior English): 20 points</li><li>8+ years of skilled work experience: 20 points</li><li>State nomination (190): 5 points</li></ul>",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogCategories = [
  "All",
  "Canada",
  "Australia",
  "Germany",
  "UK",
  "UAE",
  "Europe",
  "IELTS",
];
