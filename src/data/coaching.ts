import type { CoachingCourse } from "@/src/types";

export const coachingCourses: CoachingCourse[] = [
  {
    slug: "ielts",
    name: "IELTS",
    fullName: "International English Language Testing System",
    description:
      "The world's most popular English language test for immigration and study. Our IELTS coaching program is designed to help you achieve the band score you need for Canada, Australia, UK, or any other English-speaking destination.",
    highlights: [
      "Expert coaches with 10+ years of IELTS teaching experience",
      "Structured 8-week classroom or online program",
      "Full-length mock tests under exam conditions",
      "Personalised feedback on Writing and Speaking",
      "Score improvement guarantee (conditions apply)",
    ],
    schedule: "Weekday batches (morning/evening) and weekend batches",
    mode: "Classroom, Online Live, and Recorded",
  },
  {
    slug: "pte",
    name: "PTE",
    fullName: "Pearson Test of English Academic",
    description:
      "PTE Academic is a computer-based English test accepted by thousands of universities and immigration authorities worldwide, including Australia and UK. Our PTE coaching focuses on AI-scoring techniques and time management.",
    highlights: [
      "Targeted coaching for all 20 PTE task types",
      "AI-scored practice tests mirroring the real exam",
      "Techniques to maximise scores in Read Aloud and Write from Dictation",
      "Quick results (usually within 2 business days)",
    ],
    schedule: "Flexible batch options throughout the week",
    mode: "Classroom and Online Live",
  },
  {
    slug: "toefl",
    name: "TOEFL iBT",
    fullName: "Test of English as a Foreign Language",
    description:
      "TOEFL iBT is widely accepted by North American universities and many immigration programs. Our coaching covers all four sections with a focus on academic reading and listening strategies.",
    highlights: [
      "Section-wise strategy coaching",
      "Academic vocabulary and grammar modules",
      "Integrated and Independent writing task workshops",
      "Full-length adaptive practice tests",
    ],
    schedule: "Weekend batches available",
    mode: "Classroom and Online Live",
  },
  {
    slug: "celpip",
    name: "CELPIP",
    fullName: "Canadian English Language Proficiency Index Program",
    description:
      "CELPIP is a Canadian English test specifically accepted by Immigration, Refugees and Citizenship Canada (IRCC) for PR applications. It is a computer-delivered test, making it faster and more convenient than paper-based alternatives.",
    highlights: [
      "IRCC-accepted test for all Express Entry programs",
      "Computer-based format coaching",
      "Focus on everyday Canadian contexts in Listening and Writing",
      "Faster results than IELTS",
    ],
    schedule: "Combined with IELTS batches or standalone",
    mode: "Online Live and Recorded",
  },
  {
    slug: "oet",
    name: "OET",
    fullName: "Occupational English Test",
    description:
      "OET is specifically designed for healthcare professionals (doctors, nurses, dentists, pharmacists, and others) seeking to register and practise in English-speaking countries. Our OET coaching includes profession-specific materials.",
    highlights: [
      "Healthcare-specific coaching for 12 professions",
      "Roleplay simulations for the Speaking sub-test",
      "Medical case note writing workshops",
      "Accepted by regulators in Australia, UK, Canada, and New Zealand",
    ],
    schedule: "Weekend batches (Saturdays and Sundays)",
    mode: "Classroom and Online Live",
  },
  {
    slug: "duolingo",
    name: "Duolingo English Test",
    fullName: "Duolingo English Test (DET)",
    description:
      "The Duolingo English Test is an online, on-demand test accepted by hundreds of universities worldwide. Its adaptive format and quick turnaround make it popular with students. Our coaching covers question types and scoring strategies.",
    highlights: [
      "Accepted by 5,000+ universities globally",
      "On-demand test — no appointment needed",
      "Results in 2 days",
      "Significantly lower cost than other tests",
    ],
    schedule: "Short intensive programs (3–4 weeks)",
    mode: "Online Live and Recorded",
  },
  {
    slug: "german-language",
    name: "German Language",
    fullName: "German Language Courses (A1–C1)",
    description:
      "Learn German from scratch or advance to the level required for the Germany Opportunity Card, work visa, or student visa. Our qualified German language instructors follow CEFR standards from A1 through C1.",
    highlights: [
      "CEFR-aligned curriculum from A1 to C1",
      "Qualified native and near-native instructors",
      "Goethe-Institut exam preparation",
      "Grammar, speaking, writing, and listening integrated",
      "Directly supports Germany visa and immigration requirements",
    ],
    schedule: "Morning, evening, and weekend batches",
    mode: "Classroom, Online Live, and Self-Paced",
  },
];

export function getCourseBySlug(slug: string): CoachingCourse | undefined {
  return coachingCourses.find((c) => c.slug === slug);
}
