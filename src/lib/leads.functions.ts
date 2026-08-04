import { createServerFn } from "@tanstack/react-start";
import { LeadSchema, MessageSchema } from "@/lib/leads-schemas";
import { saveLead, saveMessage } from "@/lib/leads.server";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => LeadSchema.parse(input))
  .handler(async ({ data }) => saveLead(data));

export const submitMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => MessageSchema.parse(input))
  .handler(async ({ data }) => saveMessage(data));
