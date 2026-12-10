import { createServerFn } from "@tanstack/react-start";
import { ebookRequestSchema } from "./ebook-request";

export const requestFreeEbook = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ebookRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 60_000).toISOString();
    const { count, error: countError } = await supabaseAdmin
      .from("ebook_requests")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", since);
    if (countError) throw new Error("Unable to save your request. Please try again.");
    if (count && count > 0) return { saved: true, emailed: false };
    const { error } = await supabaseAdmin.from("ebook_requests").insert({ email: data.email });
    if (error) throw new Error("Unable to save your request. Please try again.");
    // Sender verification is required before wiring the fixed e-book email template.
    // Never claim delivery while the project has no verified email domain.
    return { saved: true, emailed: false };
  });