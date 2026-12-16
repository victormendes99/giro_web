"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/data-table/data-table";
import { Badge } from "@/components/ui/badge";
import { StockFiltersPanel } from "@/features/stock/components/stock-filters-panel";
import { StockInsights } from "@/features/stock/components/stock-insights";
import {
  useStockFilterOptions,
  useStockLots,
  useStockStats,
} from "@/features/stock/hooks/use-stock-lots";
import type { StockLot } from "@/features/stock/types/stock-lot";
import { usePagedFilters } from "@/hooks/use-paged-filters";
import type { ExpiryStatus } from "@/lib/date";

function expiryVariant(status: ExpiryStatus) {
  if (status === "ok") return "secondary" as const;
  if (status === "warning") return "outline" as const;
  return "destructive" as const;
}

const emptyFilters = {
  productName: "",
  brand: "all",
  lotCode: "all",
  store: "all",
  expiryStatus: "all",
  entryDate: {},
  expiryDate: {},
};

export function StockPage() {
  const t = useTranslations("stock");
  const { filters, setFilters, setPage, setSort, reset } =
    usePagedFilters(emptyFilters);

  const { page, pageSize, sortBy, sortOrder, ...statsFilters } = filters;
  void page;
  void pageSize;
  void sortBy;
  void sortOrder;
  const { data, isLoading } = useStockLots(filters);
  const { data: stats, isLoading: statsLoading } = useStockStats(statsFilters);
  const { data: options } = useStockFilterOptions();
  const items = data?.items ?? [];

  const columns = useMemo<ColumnDef<StockLot>[]>(
    () => [
      { accessorKey: "productName", header: t("product") },
      { accessorKey: "brand", header: t("brand") },
      { accessorKey: "lotCode", header: t("lot") },
      { accessorKey: "store", header: t("store") },
      { accessorKey: "quantity", header: t("quantity") },
      { accessorKey: "entryDate", header: t("entryDate") },
      { accessorKey: "expiryDate", header: t("expiryDate") },
      {
        accessorKey: "movementsCount",
        header: t("movements"),
      },
      {
        accessorKey: "expiryStatus",
        header: t("expiryStatus"),
        cell: ({ row }) => (
          <Badge variant={expiryVariant(row.original.expiryStatus)}>
            {t(row.original.expiryStatus)}
          </Badge>
        ),
      },
    ],
    [t],
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          {t("title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("subtitle")}</p>
      </header>

      <StockFiltersPanel
        filters={filters}
        options={options}
        onChange={setFilters}
        onClear={() => reset()}
      />

      <StockInsights stats={stats} isLoading={statsLoading} />

      <DataTable
        columns={columns}
        data={items}
        isLoading={isLoading}
        sorting={{
          sortBy: filters.sortBy,
          sortOrder: filters.sortOrder,
          onSortChange: setSort,
        }}
        pagination={
          data
            ? {
                page: data.page,
                pageSize: data.pageSize,
                total: data.total,
                totalPages: data.totalPages,
                onPageChange: setPage,
              }
            : undefined
        }
      />
    </div>
  );
}
