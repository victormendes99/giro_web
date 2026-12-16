import { storesMock } from "@/features/stores/mocks/stores";
import type { Store } from "@/features/stores/types/store";
import { paginate, type PaginatedResult, type PaginationParams } from "@/lib/pagination";
import { byTenantId } from "@/lib/tenant-scope";

export type StoreFilters = PaginationParams & {
  search?: string;
  status?: string;
  tenantId?: string;
};

export async function listStores(
  filters: StoreFilters = {},
): Promise<PaginatedResult<Store>> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const scoped = filters.tenantId
    ? byTenantId(storesMock, filters.tenantId)
    : storesMock;

  const filtered = scoped.filter((store) => {
    const search = filters.search?.toLowerCase().trim() ?? "";
    const matchesSearch =
      !search ||
      store.name.toLowerCase().includes(search) ||
      store.city.toLowerCase().includes(search);

    const status = filters.status && filters.status !== "all" ? filters.status : "";
    const matchesStatus = !status || store.status === status;

    return matchesSearch && matchesStatus;
  });

  return paginate(filtered, filters);
}
