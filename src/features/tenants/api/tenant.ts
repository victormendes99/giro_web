import {
  getTenantById,
  updateTenantMock,
} from "@/features/tenants/mocks/tenants";
import type { Tenant, TenantId } from "@/features/tenants/types/tenant";

export async function getTenant(id: TenantId): Promise<Tenant> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const tenant = getTenantById(id);
  if (!tenant) {
    throw new Error("TENANT_NOT_FOUND");
  }
  return tenant;
}

export type UpdateTenantInput = {
  name: string;
  logoUrl: string | null;
};

export async function updateTenant(
  id: TenantId,
  input: UpdateTenantInput,
): Promise<Tenant> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return updateTenantMock(id, {
    name: input.name.trim(),
    logoUrl: input.logoUrl?.trim() ? input.logoUrl.trim() : null,
  });
}
