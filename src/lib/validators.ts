import { z } from "zod";

const phoneRegex = /^[+\d][\d\s\-().]{6,14}$/;

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be less than 80 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(phoneRegex, "Please enter a valid phone number (7–15 digits)"),
  countryInterest: z.string().optional(),
  service: z.string().optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to be contacted to submit this form",
  }),
  // Honeypot — must remain empty
  website: z.string().max(0, "Bot detected").optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const eligibilitySchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be less than 80 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().regex(phoneRegex, "Please enter a valid phone number"),
  country: z.string().min(1, "Please select a country"),
  visaType: z.string().min(1, "Please select a visa type"),
  age: z.string().min(1, "Please select your age range"),
  education: z.string().min(1, "Please select your education level"),
  experience: z.string().min(1, "Please select your work experience"),
  languageScore: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to be contacted to submit this form",
  }),
  website: z.string().max(0, "Bot detected").optional(),
});

export type EligibilityFormValues = z.infer<typeof eligibilitySchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
