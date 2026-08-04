import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { LeadInput, MessageInput } from "@/lib/leads-schemas";
import { appendSheetRow } from "@/lib/sheets.server";

function getSupabase() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;

  return createClient<Database>(url, key, {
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
}

export async function saveLead(data: LeadInput) {
  const supabase = getSupabase();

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

  const sheet = await appendSheetRow("Enquiries", [
    new Date().toISOString(),
    data.name,
    data.email,
    data.phone,
    data.location || "",
    data.course_interest,
    data.experience_level || "",
    data.message || "",
  ]);

  return { ok: true, sheetSynced: sheet.ok };
}

export async function saveMessage(data: MessageInput) {
  const sheet = await appendSheetRow("Messages", [
    new Date().toISOString(),
    data.name,
    data.email,
    data.company || "",
    data.phone || "",
    data.message,
  ]);

  if (!sheet.ok) {
    throw new Error("Could not send your message. Please try again.");
  }

  return { ok: true };
}
