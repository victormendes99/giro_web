"use client";

import { useQuery } from "@tanstack/react-query";
import { listProducts } from "@/features/products/api/list-products";
import type { ProductFilters } from "@/features/products/types/product";
import { useAuth } from "@/providers/auth-provider";

export const productsQueryKey = ["products"] as const;

export function useProducts(filters: Omit<ProductFilters, "tenantId">) {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...productsQueryKey, tenantId, filters],
    queryFn: () =>
      listProducts({ ...filters, tenantId: tenantId ?? undefined }),
    enabled: Boolean(tenantId),
  });
}
