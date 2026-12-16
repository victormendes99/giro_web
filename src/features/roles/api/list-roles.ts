import type { Role } from "@/features/roles/types/role";
import { rolesMock } from "@/features/roles/mocks/roles";
import { paginate, type PaginatedResult, type PaginationParams } from "@/lib/pagination";
import { byTenantId } from "@/lib/tenant-scope";

export type RoleFilters = PaginationParams & {
  search?: string;
  status?: string;
  tenantId?: string;
};

export async function listRoles(
  filters: RoleFilters = {},
): Promise<PaginatedResult<Role>> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const scoped = filters.tenantId
    ? byTenantId(rolesMock, filters.tenantId)
    : rolesMock;

  const filtered = scoped.filter((role) => {
    const search = filters.search?.toLowerCase().trim() ?? "";
    const matchesSearch =
      !search ||
      role.name.toLowerCase().includes(search) ||
      role.permissions.toLowerCase().includes(search);

    const status = filters.status && filters.status !== "all" ? filters.status : "";
    const matchesStatus = !status || role.status === status;

    return matchesSearch && matchesStatus;
  });

  return paginate(filtered, filters);
}
