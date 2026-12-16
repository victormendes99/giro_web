"use client";

import { useQuery } from "@tanstack/react-query";
import { listRoles, type RoleFilters } from "@/features/roles/api/list-roles";
import { useAuth } from "@/providers/auth-provider";

export const rolesQueryKey = ["roles"] as const;

export function useRoles(filters: Omit<RoleFilters, "tenantId">) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...rolesQueryKey, tenantId, filters],
    queryFn: () => listRoles({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}
