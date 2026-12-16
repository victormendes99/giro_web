import { usersMock } from "@/features/users/mocks/users";
import type { User, UserFilters } from "@/features/users/types/user";
import { paginate, type PaginatedResult } from "@/lib/pagination";
import { byTenantId } from "@/lib/tenant-scope";

export async function listUsers(
  filters: UserFilters = {},
): Promise<PaginatedResult<User>> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const scoped = filters.tenantId
    ? byTenantId(usersMock, filters.tenantId)
    : usersMock;

  const filtered = scoped.filter((user) => {
    const search = filters.search?.toLowerCase().trim() ?? "";
    const matchesSearch =
      !search ||
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search) ||
      user.role.toLowerCase().includes(search) ||
      user.store.toLowerCase().includes(search);

    const status = filters.status && filters.status !== "all" ? filters.status : "";
    const matchesStatus = !status || user.status === status;

    return matchesSearch && matchesStatus;
  });

  return paginate(filtered, filters);
}
