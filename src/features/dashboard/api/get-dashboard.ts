import {
  buildStockStats,
  STOCK_STATS_TODAY,
} from "@/features/stock/api/list-stock-lots";
import { stockLotsMock } from "@/features/stock/mocks/stock-lots";
import type { StockLot } from "@/features/stock/types/stock-lot";
import type {
  DashboardAlert,
  DashboardProductRisk,
  DashboardStoreRisk,
  DashboardSummary,
} from "@/features/dashboard/types/dashboard";
import { daysUntilBrDate, formatBrDate } from "@/lib/date";
import { byTenantId } from "@/lib/tenant-scope";

function sumUnits(
  lots: StockLot[],
  filter: (lot: StockLot) => boolean = () => true,
) {
  return lots.filter(filter).reduce((sum, lot) => sum + lot.quantity, 0);
}

function buildPriorityAlerts(
  lots: StockLot[],
  today: Date,
): DashboardAlert[] {
  return lots
    .filter((lot) => lot.expiryStatus !== "ok")
    .map((lot) => ({
      id: lot.id,
      productName: lot.productName,
      brand: lot.brand,
      lotCode: lot.lotCode,
      store: lot.store,
      quantity: lot.quantity,
      expiryDate: lot.expiryDate,
      expiryStatus: lot.expiryStatus,
      daysUntilExpiry: daysUntilBrDate(lot.expiryDate, today) ?? 0,
    }))
    .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry)
    .slice(0, 8);
}

function buildStoresAtRisk(lots: StockLot[]): DashboardStoreRisk[] {
  const map = new Map<string, DashboardStoreRisk>();

  for (const lot of lots) {
    const existing = map.get(lot.store) ?? {
      name: lot.store,
      totalLots: 0,
      atRiskLots: 0,
      atRiskUnits: 0,
      expiredLots: 0,
    };

    existing.totalLots += 1;
    if (lot.expiryStatus !== "ok") {
      existing.atRiskLots += 1;
      existing.atRiskUnits += lot.quantity;
    }
    if (lot.expiryStatus === "expired") {
      existing.expiredLots += 1;
    }

    map.set(lot.store, existing);
  }

  return [...map.values()].sort(
    (a, b) =>
      b.atRiskUnits - a.atRiskUnits ||
      b.atRiskLots - a.atRiskLots ||
      b.expiredLots - a.expiredLots,
  );
}

function buildTopProductsAtRisk(
  lots: StockLot[],
  today: Date,
): DashboardProductRisk[] {
  const map = new Map<string, DashboardProductRisk>();

  for (const lot of lots) {
    if (lot.expiryStatus === "ok") continue;

    const key = lot.productId;
    const days = daysUntilBrDate(lot.expiryDate, today) ?? 999;
    const existing = map.get(key) ?? {
      productName: lot.productName,
      brand: lot.brand,
      atRiskUnits: 0,
      lotsCount: 0,
      nearestExpiryDays: days,
    };

    existing.atRiskUnits += lot.quantity;
    existing.lotsCount += 1;
    existing.nearestExpiryDays = Math.min(existing.nearestExpiryDays, days);

    map.set(key, existing);
  }

  return [...map.values()]
    .sort(
      (a, b) =>
        a.nearestExpiryDays - b.nearestExpiryDays ||
        b.atRiskUnits - a.atRiskUnits,
    )
    .slice(0, 5);
}

function unitsByStatus(lots: StockLot[]) {
  const order = ["ok", "warning", "expired"] as const;
  const map = new Map<string, number>();

  for (const status of order) map.set(status, 0);
  for (const lot of lots) {
    map.set(lot.expiryStatus, (map.get(lot.expiryStatus) ?? 0) + lot.quantity);
  }

  return order.map((name) => ({
    name,
    value: map.get(name) ?? 0,
  }));
}

export async function getDashboardSummary(
  tenantId: string,
): Promise<DashboardSummary> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const lots = byTenantId(stockLotsMock, tenantId);
  const stats = buildStockStats(lots, STOCK_STATS_TODAY);
  const totalUnits = sumUnits(lots);
  const healthyUnits = sumUnits(lots, (lot) => lot.expiryStatus === "ok");
  const atRiskUnits = totalUnits - healthyUnits;
  const healthScore =
    totalUnits > 0 ? Math.round((healthyUnits / totalUnits) * 100) : 100;

  return {
    totalLots: lots.length,
    totalUnits,
    storeCount: new Set(lots.map((lot) => lot.store)).size,
    brandCount: new Set(lots.map((lot) => lot.brand)).size,
    healthyLots: stats.lotsByStatus.find((item) => item.name === "ok")?.value ?? 0,
    expiringSoonLots:
      stats.lotsByStatus.find((item) => item.name === "warning")?.value ?? 0,
    expiredLots:
      stats.lotsByStatus.find((item) => item.name === "expired")?.value ?? 0,
    healthyUnits,
    atRiskUnits,
    healthScore,
    referenceDate: formatBrDate(STOCK_STATS_TODAY),
    stats,
    expiryTimeline: [
      { key: "alreadyExpired", value: stats.alreadyExpired },
      { key: "expiring30Days", value: stats.expiringIn30Days },
      { key: "expiring3Months", value: stats.expiringIn3Months },
      { key: "expiring6Months", value: stats.expiringIn6Months },
      { key: "expiring9Months", value: stats.expiringIn9Months },
      { key: "expiringAfter9Months", value: stats.expiringAfter9Months },
    ],
    unitsByStatus: unitsByStatus(lots),
    priorityAlerts: buildPriorityAlerts(lots, STOCK_STATS_TODAY),
    storesAtRisk: buildStoresAtRisk(lots),
    topProductsAtRisk: buildTopProductsAtRisk(lots, STOCK_STATS_TODAY),
  };
}
