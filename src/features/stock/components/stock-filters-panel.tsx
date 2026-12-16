"use client";

import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  DateRangeFilter,
  StockFilterOptions,
  StockFilters,
} from "@/features/stock/types/stock-lot";
import { cn } from "@/lib/utils";

type StockFilterValues = Omit<StockFilters, "tenantId" | "page" | "pageSize">;

type StockFiltersPanelProps = {
  filters: StockFilterValues;
  options?: StockFilterOptions;
  onChange: (next: Partial<StockFilterValues>) => void;
  onClear: () => void;
};

function DateWindow({
  label,
  fromLabel,
  toLabel,
  value,
  onChange,
}: {
  label: string;
  fromLabel: string;
  toLabel: string;
  value?: DateRangeFilter;
  onChange: (next: DateRangeFilter) => void;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-border/70 bg-background/40 p-3">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">{fromLabel}</Label>
          <Input
            type="date"
            value={value?.from ?? ""}
            onChange={(event) =>
              onChange({ ...value, from: event.target.value || undefined })
            }
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">{toLabel}</Label>
          <Input
            type="date"
            value={value?.to ?? ""}
            onChange={(event) =>
              onChange({ ...value, to: event.target.value || undefined })
            }
          />
        </div>
      </div>
    </div>
  );
}

function isActive(filters: StockFilterValues) {
  return Boolean(
    filters.productName?.trim() ||
      (filters.brand && filters.brand !== "all") ||
      (filters.lotCode && filters.lotCode !== "all") ||
      (filters.store && filters.store !== "all") ||
      (filters.expiryStatus && filters.expiryStatus !== "all") ||
      filters.entryDate?.from ||
      filters.entryDate?.to ||
      filters.expiryDate?.from ||
      filters.expiryDate?.to,
  );
}

export function StockFiltersPanel({
  filters,
  options,
  onChange,
  onClear,
}: StockFiltersPanelProps) {
  const t = useTranslations("stock");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);
  const active = isActive(filters);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-2xl border border-border/70 bg-card/50 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground/80">
          <ChevronDown
            className={cn(
              "size-4 text-muted-foreground transition-transform duration-200",
              open && "rotate-180",
            )}
          />
          {t("filtersTitle")}
          {active ? (
            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
              {t("filtersActive")}
            </span>
          ) : null}
        </CollapsibleTrigger>

        {active ? (
          <Button variant="ghost" size="sm" onClick={onClear}>
            <X className="size-3.5" />
            {tCommon("clearFilters")}
          </Button>
        ) : null}
      </div>

      <CollapsibleContent className="space-y-3 border-t border-border/60 px-4 py-4">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">{t("product")}</Label>
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={filters.productName ?? ""}
              onChange={(event) =>
                onChange({ productName: event.target.value })
              }
              placeholder={t("productNamePlaceholder")}
              className="pl-8"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">{t("brand")}</Label>
            <Select
              value={filters.brand || "all"}
              onValueChange={(value) =>
                onChange({
                  brand: value === null || value === "all" ? "all" : value,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("brand")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{tCommon("all")}</SelectItem>
                {(options?.brands ?? []).map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">{t("lot")}</Label>
            <Select
              value={filters.lotCode || "all"}
              onValueChange={(value) =>
                onChange({
                  lotCode: value === null || value === "all" ? "all" : value,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("lot")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{tCommon("all")}</SelectItem>
                {(options?.lotCodes ?? []).map((lotCode) => (
                  <SelectItem key={lotCode} value={lotCode}>
                    {lotCode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">{t("store")}</Label>
            <Select
              value={filters.store || "all"}
              onValueChange={(value) =>
                onChange({
                  store: value === null || value === "all" ? "all" : value,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("store")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{tCommon("all")}</SelectItem>
                {(options?.stores ?? []).map((store) => (
                  <SelectItem key={store} value={store}>
                    {store}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              {t("expiryStatus")}
            </Label>
            <Select
              value={filters.expiryStatus || "all"}
              onValueChange={(value) =>
                onChange({
                  expiryStatus:
                    value === null || value === "all" ? "all" : value,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("expiryStatus")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{tCommon("all")}</SelectItem>
                <SelectItem value="ok">{t("ok")}</SelectItem>
                <SelectItem value="warning">{t("warning")}</SelectItem>
                <SelectItem value="expired">{t("expired")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <DateWindow
            label={t("entryDate")}
            fromLabel={t("dateFrom")}
            toLabel={t("dateTo")}
            value={filters.entryDate}
            onChange={(entryDate) => onChange({ entryDate })}
          />
          <DateWindow
            label={t("expiryDate")}
            fromLabel={t("dateFrom")}
            toLabel={t("dateTo")}
            value={filters.expiryDate}
            onChange={(expiryDate) => onChange({ expiryDate })}
          />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
