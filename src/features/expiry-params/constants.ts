import type {
  ExpiryStatusKey,
  ExpiryThreshold,
} from "@/features/expiry-params/types/expiry-params";

export const DEFAULT_EXPIRY_THRESHOLDS: Record<
  ExpiryStatusKey,
  ExpiryThreshold
> = {
  ok: { value: 2, unit: "months" },
  warning: { value: 1, unit: "months" },
};
