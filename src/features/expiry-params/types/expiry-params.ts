import type { TenantScoped } from "@/features/tenants/types/tenant";

export type ExpiryTimeUnit = "days" | "months";

export type ExpiryStatusKey = "ok" | "warning";

export type ExpiryThreshold = {
  value: number;
  unit: ExpiryTimeUnit;
};

export type ExpiryParams = TenantScoped & {
  thresholds: Record<ExpiryStatusKey, ExpiryThreshold>;
};

export type UpdateExpiryParamsInput = {
  thresholds: Record<ExpiryStatusKey, ExpiryThreshold>;
};
