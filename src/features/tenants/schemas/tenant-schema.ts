import { z } from "zod";

export const updateTenantSchema = z.object({
  name: z.string().min(2).max(80),
  logoUrl: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        value.startsWith("/") ||
        value.startsWith("http://") ||
        value.startsWith("https://"),
      { message: "Invalid URL" },
    ),
});

export type UpdateTenantFormValues = z.infer<typeof updateTenantSchema>;
