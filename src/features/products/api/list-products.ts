import { productsMock } from "@/features/products/mocks/products";
import type { Product, ProductFilters } from "@/features/products/types/product";
import { paginate, type PaginatedResult } from "@/lib/pagination";
import { byTenantId } from "@/lib/tenant-scope";

export async function listProducts(
  filters: ProductFilters = {},
): Promise<PaginatedResult<Product>> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const scoped = filters.tenantId
    ? byTenantId(productsMock, filters.tenantId)
    : productsMock;

  const filtered = scoped.filter((product) => {
    const search = filters.search?.toLowerCase().trim() ?? "";
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(search) ||
      product.sku.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search);

    const status = filters.status && filters.status !== "all" ? filters.status : "";
    const matchesStatus = !status || product.status === status;

    return matchesSearch && matchesStatus;
  });

  return paginate(filtered, filters);
}
