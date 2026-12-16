export type TenantId = string;

export type Tenant = {
  id: TenantId;
  name: string;
  slug: string;
  logoUrl: string | null;
};

/** Entities scoped to a customer organization. */
export type TenantScoped = {
  tenant_id: TenantId;
};

export const DEFAULT_TENANT_ID: TenantId = "ten_aurora";
