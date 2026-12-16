"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/data-table/data-table";
import { ListFilters } from "@/components/data-table/list-filters";
import { Badge } from "@/components/ui/badge";
import { useMovements } from "@/features/movements/hooks/use-movements";
import type { Movement } from "@/features/movements/types/movement";
import { usePagedFilters } from "@/hooks/use-paged-filters";

export function MovementsPage() {
  const t = useTranslations("movements");
  const { filters, setFilters, setPage, setSort, reset } = usePagedFilters({
    search: "",
    type: "all",
  });

  const { data, isLoading } = useMovements(filters);
  const items = data?.items ?? [];

  const columns = useMemo<ColumnDef<Movement>[]>(
    () => [
      { accessorKey: "date", header: t("date") },
      { accessorKey: "product", header: t("product") },
      { accessorKey: "brand", header: t("brand") },
      { accessorKey: "lotCode", header: t("lot") },
      {
        accessorKey: "type",
        header: t("type"),
        cell: ({ row }) => (
          <Badge variant={row.original.type === "in" ? "secondary" : "outline"}>
            {t(row.original.type)}
          </Badge>
        ),
      },
      { accessorKey: "quantity", header: t("quantity") },
      { accessorKey: "store", header: t("store") },
      { accessorKey: "user", header: t("user") },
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

      <ListFilters
        fields={[
          {
            id: "search",
            type: "search",
            value: filters.search,
            onChange: (search) => setFilters({ search }),
          },
          {
            id: "type",
            type: "select",
            value: filters.type,
            onChange: (type) => setFilters({ type }),
            placeholder: t("type"),
            options: [
              { value: "in", label: t("in") },
              { value: "out", label: t("out") },
            ],
          },
        ]}
        onClear={() => reset()}
      />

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
