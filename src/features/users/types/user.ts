import type { PaginationParams } from "@/lib/pagination";
import type { TenantScoped } from "@/features/tenants/types/tenant";

export type UserStatus = "active" | "inactive";

export type User = TenantScoped & {
  id: string;
  name: string;
  email: string;
  role: string;
  store: string;
  status: UserStatus;
};

export type UserFilters = PaginationParams & {
  search?: string;
  status?: string;
  tenantId?: string;
};
