"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getExpiryParams,
  updateExpiryParams,
} from "@/features/expiry-params/api/expiry-params";
import type { UpdateExpiryParamsInput } from "@/features/expiry-params/types/expiry-params";
import { stockQueryKey, stockStatsQueryKey } from "@/features/stock/hooks/use-stock-lots";
import { useAuth } from "@/providers/auth-provider";

export const expiryParamsQueryKey = ["expiry-params"] as const;

export function useExpiryParams() {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...expiryParamsQueryKey, tenantId],
    queryFn: () => getExpiryParams(tenantId!),
    enabled: Boolean(tenantId),
  });
}

export function useUpdateExpiryParams() {
  const queryClient = useQueryClient();
  const { tenantId } = useAuth();

  return useMutation({
    mutationFn: (input: UpdateExpiryParamsInput) => {
      if (!tenantId) throw new Error("NO_TENANT");
      return updateExpiryParams(tenantId, input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: expiryParamsQueryKey });
      void queryClient.invalidateQueries({ queryKey: stockQueryKey });
      void queryClient.invalidateQueries({ queryKey: stockStatsQueryKey });
    },
  });
}
