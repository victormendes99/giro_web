import type { ExpiryStatus } from "@/lib/date";
import type { StockStats } from "@/features/stock/types/stock-lot";

export type DashboardExpiryBucket = {
  key:
    | "alreadyExpired"
    | "expiring30Days"
    | "expiring3Months"
    | "expiring6Months"
    | "expiring9Months"
    | "expiringAfter9Months";
  value: number;
};

export type DashboardAlert = {
  id: string;
  productName: string;
  brand: string;
  lotCode: string;
  store: string;
  quantity: number;
  expiryDate: string;
  expiryStatus: ExpiryStatus;
  daysUntilExpiry: number;
};

export type DashboardStoreRisk = {
  name: string;
  totalLots: number;
  atRiskLots: number;
  atRiskUnits: number;
  expiredLots: number;
};

export type DashboardProductRisk = {
  productName: string;
  brand: string;
  atRiskUnits: number;
  lotsCount: number;
  nearestExpiryDays: number;
};

export type DashboardSummary = {
  totalLots: number;
  totalUnits: number;
  storeCount: number;
  brandCount: number;
  healthyLots: number;
  expiringSoonLots: number;
  expiredLots: number;
  healthyUnits: number;
  atRiskUnits: number;
  healthScore: number;
  referenceDate: string;
  stats: StockStats;
  expiryTimeline: DashboardExpiryBucket[];
  unitsByStatus: { name: ExpiryStatus; value: number }[];
  priorityAlerts: DashboardAlert[];
  storesAtRisk: DashboardStoreRisk[];
  topProductsAtRisk: DashboardProductRisk[];
};
