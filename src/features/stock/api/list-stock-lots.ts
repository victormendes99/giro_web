import { getExpiryParamsSnapshot } from "@/features/expiry-params/api/expiry-params";
import { stockLotsMock } from "@/features/stock/mocks/stock-lots";
import type {
  StockFilterOptions,
  StockFilters,
  StockLot,
  StockStats,
} from "@/features/stock/types/stock-lot";
import { daysUntilBrDate, isBrDateInRange } from "@/lib/date";
import { resolveExpiryStatus } from "@/lib/expiry-thresholds";
import { paginate, type PaginatedResult } from "@/lib/pagination";
import { byTenantId } from "@/lib/tenant-scope";

/** Aligned with mock stock expiry reference. */
export const STOCK_STATS_TODAY = new Date(2026, 7, 26);

function hasDateRange(range?: { from?: string; to?: string }) {
  return Boolean(range?.from || range?.to);
}

export function filterStockLots(filters: StockFilters = {}): StockLot[] {
  const scoped = filters.tenantId
    ? byTenantId(stockLotsMock, filters.tenantId)
    : stockLotsMock;

  const thresholds = filters.tenantId
    ? getExpiryParamsSnapshot(filters.tenantId).thresholds
    : undefined;

  const enriched = scoped.map((lot) => ({
    ...lot,
    expiryStatus: resolveExpiryStatus(
      lot.expiryDate,
      thresholds,
      STOCK_STATS_TODAY,
    ),
  }));

  return enriched.filter((lot) => {
    const productName = filters.productName?.toLowerCase().trim() ?? "";
    const matchesProduct =
      !productName || lot.productName.toLowerCase().includes(productName);

    const brand =
      filters.brand && filters.brand !== "all" ? filters.brand : "";
    const matchesBrand = !brand || lot.brand === brand;

    const lotCode =
      filters.lotCode && filters.lotCode !== "all" ? filters.lotCode : "";
    const matchesLot = !lotCode || lot.lotCode === lotCode;

    const store =
      filters.store && filters.store !== "all" ? filters.store : "";
    const matchesStore = !store || lot.store === store;

    const status =
      filters.expiryStatus && filters.expiryStatus !== "all"
        ? filters.expiryStatus
        : "";
    const matchesStatus = !status || lot.expiryStatus === status;

    const matchesEntry =
      !hasDateRange(filters.entryDate) ||
      isBrDateInRange(
        lot.entryDate,
        filters.entryDate?.from,
        filters.entryDate?.to,
      );

    const matchesExpiry =
      !hasDateRange(filters.expiryDate) ||
      isBrDateInRange(
        lot.expiryDate,
        filters.expiryDate?.from,
        filters.expiryDate?.to,
      );

    return (
      matchesProduct &&
      matchesBrand &&
      matchesLot &&
      matchesStore &&
      matchesStatus &&
      matchesEntry &&
      matchesExpiry
    );
  });
}

function sumByKey(lots: StockLot[], key: "brand" | "store") {
  const map = new Map<string, number>();
  for (const lot of lots) {
    const label = lot[key];
    map.set(label, (map.get(label) ?? 0) + lot.quantity);
  }
  return [...map.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

function countByStatus(lots: StockLot[]) {
  const order = ["ok", "warning", "expired"] as const;
  const map = new Map<string, number>();
  for (const status of order) map.set(status, 0);
  for (const lot of lots) {
    map.set(lot.expiryStatus, (map.get(lot.expiryStatus) ?? 0) + 1);
  }
  return order.map((status) => ({
    name: status,
    value: map.get(status) ?? 0,
  }));
}

function countExpiringBetween(
  lots: StockLot[],
  minDays: number,
  maxDays: number,
  today: Date,
) {
  return lots.filter((lot) => {
    const days = daysUntilBrDate(lot.expiryDate, today);
    return days !== null && days >= minDays && days <= maxDays;
  }).length;
}

function countAlreadyExpired(lots: StockLot[], today: Date) {
  return lots.filter((lot) => {
    const days = daysUntilBrDate(lot.expiryDate, today);
    return days !== null && days < 0;
  }).length;
}

function countExpiringAfter(lots: StockLot[], minDaysExclusive: number, today: Date) {
  return lots.filter((lot) => {
    const days = daysUntilBrDate(lot.expiryDate, today);
    return days !== null && days > minDaysExclusive;
  }).length;
}

export function buildStockStats(
  lots: StockLot[],
  today = STOCK_STATS_TODAY,
): StockStats {
  return {
    quantityByBrand: sumByKey(lots, "brand"),
    lotsCount: lots.length,
    quantityByStore: sumByKey(lots, "store"),
    lotsByStatus: countByStatus(lots),
    alreadyExpired: countAlreadyExpired(lots, today),
    expiringIn30Days: countExpiringBetween(lots, 0, 30, today),
    expiringIn3Months: countExpiringBetween(lots, 31, 90, today),
    expiringIn6Months: countExpiringBetween(lots, 91, 180, today),
    expiringIn9Months: countExpiringBetween(lots, 181, 270, today),
    expiringAfter9Months: countExpiringAfter(lots, 270, today),
  };
}

export async function listStockLots(
  filters: StockFilters = {},
): Promise<PaginatedResult<StockLot>> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return paginate(filterStockLots(filters), filters);
}

export async function getStockStats(
  filters: Omit<StockFilters, "page" | "pageSize" | "sortBy" | "sortOrder"> = {},
): Promise<StockStats> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return buildStockStats(filterStockLots(filters));
}

export async function getStockFilterOptions(
  tenantId: string,
): Promise<StockFilterOptions> {
  await new Promise((resolve) => setTimeout(resolve, 100));

  const scoped = byTenantId(stockLotsMock, tenantId);
  const brands = [...new Set(scoped.map((lot) => lot.brand))].sort();
  const lotCodes = [...new Set(scoped.map((lot) => lot.lotCode))].sort();
  const stores = [...new Set(scoped.map((lot) => lot.store))].sort();

  return { brands, lotCodes, stores };
}
