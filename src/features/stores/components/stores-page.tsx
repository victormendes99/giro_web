"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/data-table/data-table";
import { ListFilters } from "@/components/data-table/list-filters";
import { Badge } from "@/components/ui/badge";
import { useStores } from "@/features/stores/hooks/use-stores";
import type { Store } from "@/features/stores/types/store";
import { usePagedFilters } from "@/hooks/use-paged-filters";

export function StoresPage() {
  const t = useTranslations("stores");
  const tCommon = useTranslations("common");
  const { filters, setFilters, setPage, setSort, reset } = usePagedFilters({
    search: "",
    status: "all",
  });

  const { data, isLoading } = useStores(filters);
  const items = data?.items ?? [];

  const columns = useMemo<ColumnDef<Store>[]>(
    () => [
      { accessorKey: "name", header: t("name") },
      { accessorKey: "city", header: t("city") },
      {
        accessorKey: "status",
        header: tCommon("status"),
        cell: ({ row }) => (
          <Badge variant={row.original.status === "active" ? "default" : "secondary"}>
            {row.original.status === "active"
              ? tCommon("active")
              : tCommon("inactive")}
          </Badge>
        ),
      },
    ],
    [t, tCommon],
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
            id: "status",
            type: "select",
            value: filters.status,
            onChange: (status) => setFilters({ status }),
            placeholder: tCommon("status"),
            options: [
              { value: "active", label: tCommon("active") },
              { value: "inactive", label: tCommon("inactive") },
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
