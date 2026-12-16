import { DEFAULT_TENANT_ID } from "@/features/tenants/types/tenant";
import { DEFAULT_EXPIRY_THRESHOLDS } from "@/features/expiry-params/constants";
import type { ExpiryParams } from "@/features/expiry-params/types/expiry-params";

export const expiryParamsMock: ExpiryParams[] = [
  {
    tenant_id: DEFAULT_TENANT_ID,
    thresholds: { ...DEFAULT_EXPIRY_THRESHOLDS },
  },
  {
    tenant_id: "ten_verde",
    thresholds: { ...DEFAULT_EXPIRY_THRESHOLDS },
  },
];
