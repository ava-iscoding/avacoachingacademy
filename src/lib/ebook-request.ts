import { z } from "zod";

export const ebookRequestSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(254).transform((value) => value.toLowerCase()),
  website: z.string().max(0).optional(),
});