import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Enter at least 2 characters").max(100),
  businessEmail: z.string().trim().email("Enter a valid business email").max(254),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.enum([
    "QA Strategy",
    "Web Automation",
    "Mobile Testing",
    "API Testing",
    "Performance Testing",
    "AI-Assisted QA",
    "Other",
  ], { error: "Select a QA service" }),
  budget: z.enum(["Not sure", "Under $1,000", "$1,000-$5,000", "$5,000-$15,000", "$15,000+", "Prefer not to say"]).optional(),
  description: z.string().trim().min(20, "Describe the project in at least 20 characters").max(3000),
  timeline: z.enum(["Not sure", "As soon as possible", "Within 1 month", "1-3 months", "3-6 months", "6+ months"]).optional(),
  consent: z.literal(true, { error: "Consent is required" }),
  website: z.string().max(0).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
