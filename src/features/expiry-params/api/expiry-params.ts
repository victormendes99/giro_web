import { DEFAULT_EXPIRY_THRESHOLDS } from "@/features/expiry-params/constants";
import { expiryParamsMock } from "@/features/expiry-params/mocks/expiry-params";
import type {
  ExpiryParams,
  UpdateExpiryParamsInput,
} from "@/features/expiry-params/types/expiry-params";

function buildParamsForTenant(tenantId: string): ExpiryParams {
  const existing = expiryParamsMock.find((item) => item.tenant_id === tenantId);

  return (
    existing ?? {
      tenant_id: tenantId,
      thresholds: { ...DEFAULT_EXPIRY_THRESHOLDS },
    }
  );
}

export async function getExpiryParams(tenantId: string): Promise<ExpiryParams> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return buildParamsForTenant(tenantId);
}

export async function updateExpiryParams(
  tenantId: string,
  input: UpdateExpiryParamsInput,
): Promise<ExpiryParams> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const index = expiryParamsMock.findIndex((item) => item.tenant_id === tenantId);

  const updated: ExpiryParams = {
    tenant_id: tenantId,
    thresholds: input.thresholds,
  };

  if (index >= 0) {
    expiryParamsMock[index] = updated;
  } else {
    expiryParamsMock.push(updated);
  }

  return updated;
}

/** Sync accessor for stock expiry resolution in mock APIs. */
export function getExpiryParamsSnapshot(tenantId: string): ExpiryParams {
  return buildParamsForTenant(tenantId);
}
