"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getStockFilterOptions,
  getStockStats,
  listStockLots,
} from "@/features/stock/api/list-stock-lots";
import type { StockFilters } from "@/features/stock/types/stock-lot";
import { useAuth } from "@/providers/auth-provider";

export const stockQueryKey = ["stock"] as const;
export const stockStatsQueryKey = ["stock-stats"] as const;
export const stockFilterOptionsQueryKey = ["stock-filter-options"] as const;

export function useStockLots(filters: Omit<StockFilters, "tenantId">) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...stockQueryKey, tenantId, filters],
    queryFn: () =>
      listStockLots({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}

export function useStockStats(
  filters: Omit<
    StockFilters,
    "tenantId" | "page" | "pageSize" | "sortBy" | "sortOrder"
  >,
) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...stockStatsQueryKey, tenantId, filters],
    queryFn: () =>
      getStockStats({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}

export function useStockFilterOptions() {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...stockFilterOptionsQueryKey, tenantId],
    queryFn: () => getStockFilterOptions(tenantId!),
    enabled: Boolean(tenantId),
  });
}
