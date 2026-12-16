"use client";

import { useQuery } from "@tanstack/react-query";
import { listUsers } from "@/features/users/api/list-users";
import type { UserFilters } from "@/features/users/types/user";
import { useAuth } from "@/providers/auth-provider";

export const usersQueryKey = ["users"] as const;

export function useUsers(filters: Omit<UserFilters, "tenantId">) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...usersQueryKey, tenantId, filters],
    queryFn: () => listUsers({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}
