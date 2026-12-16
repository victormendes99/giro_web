import type { TenantScoped } from "@/features/tenants/types/tenant";

export type RoleStatus = "active" | "inactive";

export type Role = TenantScoped & {
  id: string;
  name: string;
  permissions: string;
  status: RoleStatus;
};
