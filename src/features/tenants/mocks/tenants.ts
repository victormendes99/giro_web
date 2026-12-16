import {
  DEFAULT_TENANT_ID,
  type Tenant,
  type TenantId,
} from "@/features/tenants/types/tenant";

let tenantsStore: Tenant[] = [
  {
    id: DEFAULT_TENANT_ID,
    name: "Mercado Aurora",
    slug: "mercado-aurora",
    logoUrl: "/tenants/mercado-aurora.svg",
  },
  {
    id: "ten_verde",
    name: "Supermercado Verde",
    slug: "supermercado-verde",
    logoUrl: null,
  },
];

export function listTenantsMock(): Tenant[] {
  return [...tenantsStore];
}

export function getTenantById(id: TenantId): Tenant | undefined {
  return tenantsStore.find((tenant) => tenant.id === id);
}

export function updateTenantMock(
  id: TenantId,
  patch: Partial<Pick<Tenant, "name" | "logoUrl">>,
): Tenant {
  const index = tenantsStore.findIndex((tenant) => tenant.id === id);
  if (index < 0) {
    throw new Error("TENANT_NOT_FOUND");
  }

  tenantsStore = tenantsStore.map((tenant, i) =>
    i === index
      ? {
          ...tenant,
          ...patch,
        }
      : tenant,
  );

  return tenantsStore[index]!;
}
