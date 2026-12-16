import type { TenantScoped } from "@/features/tenants/types/tenant";

export type StoreStatus = "active" | "inactive";

export type Store = TenantScoped & {
  id: string;
  name: string;
  city: string;
  status: StoreStatus;
};
