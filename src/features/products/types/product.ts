import type { TenantScoped } from "@/features/tenants/types/tenant";
import type { PaginationParams } from "@/lib/pagination";

export type ProductStatus = "active" | "inactive";

/** Catalog product model (no quantity / expiry — those live on stock lots). */
export type Product = TenantScoped & {
  id: string;
  name: string;
  sku: string;
  brand: string;
  status: ProductStatus;
};

export type ProductFilters = PaginationParams & {
  search?: string;
  status?: string;
  tenantId?: string;
};
