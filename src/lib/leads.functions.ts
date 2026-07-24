import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

const LeadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(3).max(40),
  location: z.string().trim().max(160).optional().or(z.literal("")),
  course_interest: z.string().trim().min(1).max(80),
  experience_level: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => LeadSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env.SUPABASE_URL!;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY!;

    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
            h.delete("Authorization");
          }
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const { error } = await supabase.from("leads").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      location: data.location || null,
      course_interest: data.course_interest,
      experience_level: data.experience_level || null,
      message: data.message || null,
    });

    if (error) {
      console.error("[leads] insert failed", error);
      throw new Error("Could not save enquiry. Please try again.");
    }

    // Best-effort admin notification via Lovable Emails.
    // Silently no-ops until an email domain is configured.
    try {
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      await sendTemplateEmail("enquiry-notification", "afroz@mentoraglobal.net", {
        templateData: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          location: data.location || "—",
          course_interest: data.course_interest,
          experience_level: data.experience_level || "—",
          message: data.message || "—",
        },
      });
    } catch (err) {
      console.warn("[leads] notification email skipped", err);
    }

    return { ok: true };
  });
