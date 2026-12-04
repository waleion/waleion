import { z } from "zod";
import { PROJECT_BUDGETS } from "@/constants/project-budgets";
import { FIELD_LIMITS, isValidPhone } from "@/lib/leads/fields";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1).max(FIELD_LIMITS.name),
  email: z.string().trim().email("Enter a valid email address").max(FIELD_LIMITS.email),
  company: z.string().trim().min(1).max(FIELD_LIMITS.company),
  phone: z.string().refine(isValidPhone, "Enter a valid phone number"),
  budget: z.enum(PROJECT_BUDGETS),
  message: z.string().trim().min(1).max(FIELD_LIMITS.message),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
