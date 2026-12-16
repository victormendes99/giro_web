"use client";

import { useQuery } from "@tanstack/react-query";
import { listStores, type StoreFilters } from "@/features/stores/api/list-stores";
import { useAuth } from "@/providers/auth-provider";

export const storesQueryKey = ["stores"] as const;

export function useStores(filters: Omit<StoreFilters, "tenantId">) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...storesQueryKey, tenantId, filters],
    queryFn: () => listStores({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}
