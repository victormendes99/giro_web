"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getTenant,
  updateTenant,
  type UpdateTenantInput,
} from "@/features/tenants/api/tenant";
import type { TenantId } from "@/features/tenants/types/tenant";
import { useAuth } from "@/providers/auth-provider";

export const tenantQueryKey = ["tenant"] as const;

export function useTenant(tenantId?: TenantId | null) {
  return useQuery({
    queryKey: [...tenantQueryKey, tenantId],
    queryFn: () => getTenant(tenantId!),
    enabled: Boolean(tenantId),
  });
}

export function useUpdateTenant() {
  const queryClient = useQueryClient();
  const { user, updateTenantSession } = useAuth();

  return useMutation({
    mutationFn: (input: UpdateTenantInput) => {
      if (!user?.tenant_id) {
        throw new Error("NO_TENANT");
      }
      return updateTenant(user.tenant_id, input);
    },
    onSuccess: (tenant) => {
      updateTenantSession(tenant);
      void queryClient.invalidateQueries({ queryKey: tenantQueryKey });
    },
  });
}
