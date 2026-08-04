import { z } from "zod";

export const LeadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(3).max(40),
  location: z.string().trim().max(160).optional().or(z.literal("")),
  course_interest: z.string().trim().min(1).max(80),
  experience_level: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const MessageSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(2000),
});

export type LeadInput = z.infer<typeof LeadSchema>;
export type MessageInput = z.infer<typeof MessageSchema>;
