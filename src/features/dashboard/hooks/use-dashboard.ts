"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary } from "@/features/dashboard/api/get-dashboard";
import { useAuth } from "@/providers/auth-provider";

export const dashboardQueryKey = ["dashboard"] as const;

export function useDashboard() {
  const { tenantId } = useAuth();

  return useQuery({
    queryKey: [...dashboardQueryKey, tenantId],
    queryFn: () => getDashboardSummary(tenantId!),
    enabled: Boolean(tenantId),
  });
}
