import { DEFAULT_EXPIRY_THRESHOLDS } from "@/features/expiry-params/constants";
import type {
  ExpiryStatusKey,
  ExpiryThreshold,
} from "@/features/expiry-params/types/expiry-params";
import { daysUntilBrDate, type ExpiryStatus } from "@/lib/date";

export function toExpiryDays(value: number, unit: "days" | "months"): number {
  return unit === "months" ? value * 30 : value;
}

export function resolveExpiryStatus(
  expiryDate: string,
  thresholds: Record<ExpiryStatusKey, ExpiryThreshold> | undefined,
  today = new Date(),
): ExpiryStatus {
  const config = thresholds ?? DEFAULT_EXPIRY_THRESHOLDS;
  const warningDays = toExpiryDays(
    config.warning.value,
    config.warning.unit,
  );
  const okDays = toExpiryDays(config.ok.value, config.ok.unit);

  const days = daysUntilBrDate(expiryDate, today);
  if (days === null) return "ok";
  if (days < 0) return "expired";
  if (days <= warningDays) return "warning";
  if (days <= okDays) return "warning";
  return "ok";
}

export function thresholdsToDays(
  thresholds: Record<ExpiryStatusKey, ExpiryThreshold>,
) {
  return {
    okDays: toExpiryDays(thresholds.ok.value, thresholds.ok.unit),
    warningDays: toExpiryDays(
      thresholds.warning.value,
      thresholds.warning.unit,
    ),
  };
}
