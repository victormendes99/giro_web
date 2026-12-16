"use client";

import { useQuery } from "@tanstack/react-query";
import {
  listMovements,
  type MovementFilters,
} from "@/features/movements/api/list-movements";
import { useAuth } from "@/providers/auth-provider";

export const movementsQueryKey = ["movements"] as const;

export function useMovements(filters: Omit<MovementFilters, "tenantId">) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...movementsQueryKey, tenantId, filters],
    queryFn: () =>
      listMovements({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}
