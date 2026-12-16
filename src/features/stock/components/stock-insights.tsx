"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { StockStats } from "@/features/stock/types/stock-lot";
import { cn } from "@/lib/utils";

const BRAND_COLOR = "oklch(0.72 0.12 55)";
const STORE_COLOR = "oklch(0.72 0.1 145)";
const STATUS_COLORS: Record<string, string> = {
  ok: "oklch(0.72 0.1 145)",
  warning: "oklch(0.78 0.1 75)",
  expired: "oklch(0.6 0.18 25)",
};

type StockInsightsProps = {
  stats?: StockStats;
  isLoading?: boolean;
};

function ChartCard({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      <p className="mb-3 text-sm font-medium text-muted-foreground">{title}</p>
      {children}
    </div>
  );
}

function MetricCard({
  title,
  value,
  isLoading,
  accent,
}: {
  title: string;
  value: number;
  isLoading?: boolean;
  accent?: string;
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm backdrop-blur-sm">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p
        className={cn(
          "mt-2 font-heading text-3xl font-semibold tracking-tight",
          accent,
        )}
      >
        {isLoading ? "—" : value}
      </p>
    </div>
  );
}

function EmptyChart({ label }: { label: string }) {
  return (
    <div className="flex h-44 items-center justify-center text-sm text-muted-foreground">
      {label}
    </div>
  );
}

export function StockInsights({ stats, isLoading }: StockInsightsProps) {
  const t = useTranslations("stock");
  const [open, setOpen] = useState(false);

  const statusData =
    stats?.lotsByStatus.map((item) => ({
      ...item,
      label: t(item.name as "ok" | "warning" | "expired"),
    })) ?? [];

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-2xl border border-border/70 bg-card/50 shadow-sm"
    >
      <div className="flex items-center px-4 py-3">
        <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground/80">
          <ChevronDown
            className={cn(
              "size-4 text-muted-foreground transition-transform duration-200",
              open && "rotate-180",
            )}
          />
          {t("chartsTitle")}
          {stats ? (
            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
              {t("chartLotsCountHintShort", { count: stats.lotsCount })}
            </span>
          ) : null}
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="space-y-4 border-t border-border/60 px-4 py-4">
      <div className="grid gap-4 xl:grid-cols-4">
        <ChartCard title={t("chartByBrand")} className="xl:col-span-1">
          {!stats || stats.quantityByBrand.length === 0 ? (
            <EmptyChart label={isLoading ? t("chartsLoading") : t("chartsEmpty")} />
          ) : (
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.quantityByBrand} margin={{ left: -12, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.9 0.015 75)" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    interval={0}
                    angle={-18}
                    textAnchor="end"
                    height={48}
                  />
                  <YAxis tick={{ fontSize: 11 }} width={36} />
                  <Tooltip
                    cursor={{ fill: "oklch(0.72 0.12 55 / 0.08)" }}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid oklch(0.9 0.015 75)",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="value" fill={BRAND_COLOR} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

        <ChartCard title={t("chartLotsCount")} className="flex flex-col justify-center">
          <p className="font-heading text-5xl font-semibold tracking-tight text-primary md:text-6xl">
            {isLoading || !stats ? "—" : stats.lotsCount}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{t("chartLotsCountHint")}</p>
        </ChartCard>

        <ChartCard title={t("chartByStore")}>
          {!stats || stats.quantityByStore.length === 0 ? (
            <EmptyChart label={isLoading ? t("chartsLoading") : t("chartsEmpty")} />
          ) : (
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.quantityByStore} margin={{ left: -12, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.9 0.015 75)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} width={36} />
                  <Tooltip
                    cursor={{ fill: "oklch(0.72 0.1 145 / 0.08)" }}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid oklch(0.9 0.015 75)",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="value" fill={STORE_COLOR} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>

        <ChartCard title={t("chartByStatus")}>
          {!stats || stats.lotsByStatus.every((item) => item.value === 0) ? (
            <EmptyChart label={isLoading ? t("chartsLoading") : t("chartsEmpty")} />
          ) : (
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData} margin={{ left: -12, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.9 0.015 75)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} width={36} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid oklch(0.9 0.015 75)",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {statusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[entry.name] ?? BRAND_COLOR}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          title={t("alreadyExpired")}
          value={stats?.alreadyExpired ?? 0}
          isLoading={isLoading || !stats}
          accent="text-destructive"
        />
        <MetricCard
          title={t("expiring30Days")}
          value={stats?.expiringIn30Days ?? 0}
          isLoading={isLoading || !stats}
          accent="text-destructive"
        />
        <MetricCard
          title={t("expiring3Months")}
          value={stats?.expiringIn3Months ?? 0}
          isLoading={isLoading || !stats}
          accent="text-warning"
        />
        <MetricCard
          title={t("expiring6Months")}
          value={stats?.expiringIn6Months ?? 0}
          isLoading={isLoading || !stats}
        />
        <MetricCard
          title={t("expiring9Months")}
          value={stats?.expiringIn9Months ?? 0}
          isLoading={isLoading || !stats}
          accent="text-success"
        />
        <MetricCard
          title={t("expiringAfter9Months")}
          value={stats?.expiringAfter9Months ?? 0}
          isLoading={isLoading || !stats}
          accent="text-success"
        />
      </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
