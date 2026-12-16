import { z } from "zod";
import { toExpiryDays } from "@/lib/expiry-thresholds";

const thresholdSchema = z.object({
  value: z.number().int().min(1),
  unit: z.enum(["days", "months"]),
});

export const updateExpiryParamsSchema = z
  .object({
    thresholds: z.object({
      ok: thresholdSchema,
      warning: thresholdSchema,
    }),
  })
  .superRefine((data, ctx) => {
    const okDays = toExpiryDays(
      data.thresholds.ok.value,
      data.thresholds.ok.unit,
    );
    const warningDays = toExpiryDays(
      data.thresholds.warning.value,
      data.thresholds.warning.unit,
    );

    if (okDays <= warningDays) {
      ctx.addIssue({
        code: "custom",
        message: "okMustBeGreaterThanWarning",
        path: ["thresholds", "ok", "value"],
      });
    }
  });

export type UpdateExpiryParamsFormValues = z.infer<
  typeof updateExpiryParamsSchema
>;
