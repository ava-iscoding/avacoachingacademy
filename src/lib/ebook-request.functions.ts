import { createServerFn } from "@tanstack/react-start";
import { ebookRequestSchema } from "./ebook-request";

export const requestFreeEbook = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ebookRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.rpc("save_ebook_request", { p_email: data.email });
    if (error) throw new Error("Unable to save your request. Please try again.");
    // Sender verification is required before wiring the fixed e-book email template.
    // Never claim delivery while the project has no verified email domain.
    return { saved: true, emailed: false };
  });