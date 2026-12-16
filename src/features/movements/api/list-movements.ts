import { movementsMock } from "@/features/movements/mocks/movements";
import type { Movement } from "@/features/movements/types/movement";
import { paginate, type PaginatedResult, type PaginationParams } from "@/lib/pagination";
import { byTenantId } from "@/lib/tenant-scope";

export type MovementFilters = PaginationParams & {
  search?: string;
  type?: string;
  tenantId?: string;
};

export async function listMovements(
  filters: MovementFilters = {},
): Promise<PaginatedResult<Movement>> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const scoped = filters.tenantId
    ? byTenantId(movementsMock, filters.tenantId)
    : movementsMock;

  const filtered = scoped.filter((movement) => {
    const search = filters.search?.toLowerCase().trim() ?? "";
    const matchesSearch =
      !search ||
      movement.product.toLowerCase().includes(search) ||
      movement.brand.toLowerCase().includes(search) ||
      movement.lotCode.toLowerCase().includes(search) ||
      movement.store.toLowerCase().includes(search) ||
      movement.user.toLowerCase().includes(search);

    const type = filters.type && filters.type !== "all" ? filters.type : "";
    const matchesType = !type || movement.type === type;

    return matchesSearch && matchesType;
  });

  return paginate(filtered, filters);
}
