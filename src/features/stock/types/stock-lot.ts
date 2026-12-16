import type { TenantScoped } from "@/features/tenants/types/tenant";
import type { ExpiryStatus } from "@/lib/date";
import type { PaginationParams } from "@/lib/pagination";

export type StockLot = TenantScoped & {
  id: string;
  productId: string;
  productName: string;
  brand: string;
  sku: string;
  lotCode: string;
  store: string;
  quantity: number;
  entryDate: string;
  expiryDate: string;
  expiryStatus: ExpiryStatus;
  movementsCount: number;
};

export type DateRangeFilter = {
  from?: string;
  to?: string;
};

export type StockFilters = PaginationParams & {
  productName?: string;
  brand?: string;
  lotCode?: string;
  store?: string;
  expiryStatus?: string;
  entryDate?: DateRangeFilter;
  expiryDate?: DateRangeFilter;
  tenantId?: string;
};

export type StockFilterOptions = {
  brands: string[];
  lotCodes: string[];
  stores: string[];
};

export type StockNamedValue = {
  name: string;
  value: number;
};

export type StockStats = {
  quantityByBrand: StockNamedValue[];
  lotsCount: number;
  quantityByStore: StockNamedValue[];
  lotsByStatus: StockNamedValue[];
  alreadyExpired: number;
  expiringIn30Days: number;
  expiringIn3Months: number;
  expiringIn6Months: number;
  expiringIn9Months: number;
  expiringAfter9Months: number;
};
