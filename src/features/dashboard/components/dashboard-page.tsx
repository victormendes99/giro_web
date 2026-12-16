"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  Package,
  ShieldAlert,
  Store,
  Tag,
  Timer,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useDashboard } from "@/features/dashboard/hooks/use-dashboard";
import type { DashboardSummary } from "@/features/dashboard/types/dashboard";
import { useAuth } from "@/providers/auth-provider";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  ok: "oklch(0.72 0.1 145)",
  warning: "oklch(0.78 0.1 75)",
  expired: "oklch(0.6 0.18 25)",
};

const TIMELINE_COLORS = [
  "oklch(0.6 0.18 25)",
  "oklch(0.65 0.16 35)",
  "oklch(0.78 0.1 75)",
  "oklch(0.75 0.08 95)",
  "oklch(0.72 0.09 125)",
  "oklch(0.72 0.1 145)",
];

const BRAND_COLOR = "oklch(0.72 0.12 55)";
const STORE_COLOR = "oklch(0.72 0.1 145)";

function HealthRing({
  score,
  isLoading,
}: {
  score: number;
  isLoading?: boolean;
}) {
  const radius = 54;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const tone =
    score >= 80
      ? "text-success"
      : score >= 60
        ? "text-warning"
        : "text-destructive";

  const strokeColor =
    score >= 80
      ? "oklch(0.72 0.1 145)"
      : score >= 60
        ? "oklch(0.78 0.1 75)"
        : "oklch(0.6 0.18 25)";

  return (
    <div className="relative flex size-36 shrink-0 items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="-rotate-90">
        <circle
          stroke="oklch(0.9 0.015 75 / 0.5)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {!isLoading ? (
          <circle
            stroke={strokeColor}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-700 ease-out"
          />
        ) : null}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("font-heading text-4xl font-semibold tabular-nums", tone)}>
          {isLoading ? "—" : score}
        </span>
        <span className="text-xs text-muted-foreground">%</span>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  accent,
  isLoading,
  delay,
}: {
  label: string;
  value: number | string;
  hint?: string;
  icon: typeof Package;
  accent?: string;
  isLoading?: boolean;
  delay?: number;
}) {
  return (
    <div
      className="group rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm backdrop-blur-sm transition-colors hover:border-primary/25 hover:bg-card/90 animate-in fade-in slide-in-from-bottom-3 fill-mode-both"
      style={{ animationDelay: `${delay ?? 0}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p
            className={cn(
              "mt-2 font-heading text-3xl font-semibold tracking-tight tabular-nums",
              accent,
            )}
          >
            {isLoading ? "—" : value}
          </p>
          {hint ? (
            <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
        <div className="rounded-xl bg-primary/10 p-2.5 text-primary transition-colors group-hover:bg-primary/15">
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/70 bg-card/70 p-5 shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      <div className="mb-4">
        <p className="font-medium">{title}</p>
        {subtitle ? (
          <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}

function formatUnits(value: number) {
  return value.toLocaleString("pt-BR");
}

function DashboardCharts({
  data,
  isLoading,
}: {
  data?: DashboardSummary;
  isLoading?: boolean;
}) {
  const t = useTranslations("dashboard");
  const tStock = useTranslations("stock");

  const timelineData =
    data?.expiryTimeline.map((item, index) => ({
      ...item,
      label: tStock(item.key),
      fill: TIMELINE_COLORS[index] ?? BRAND_COLOR,
    })) ?? [];

  const statusData =
    data?.unitsByStatus.map((item) => ({
      ...item,
      label: tStock(item.name),
    })) ?? [];

  const tooltipStyle = {
    borderRadius: 12,
    border: "1px solid oklch(0.9 0.015 75)",
    fontSize: 12,
  };

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <ChartCard
        title={t("expiryTimeline")}
        subtitle={t("expiryTimelineHint")}
        className="lg:col-span-2"
      >
        {!data || timelineData.every((item) => item.value === 0) ? (
          <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
            {isLoading ? t("loading") : t("empty")}
          </div>
        ) : (
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineData} margin={{ left: -8, right: 8, bottom: 8 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="oklch(0.9 0.015 75)"
                />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 10 }}
                  interval={0}
                  angle={-16}
                  textAnchor="end"
                  height={72}
                />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} width={32} />
                <Tooltip
                  cursor={{ fill: "oklch(0.72 0.12 55 / 0.06)" }}
                  contentStyle={tooltipStyle}
                  formatter={(value) => [value, t("lots")]}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {timelineData.map((entry) => (
                    <Cell key={entry.key} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      <ChartCard
        title={t("unitsByStatus")}
        subtitle={t("unitsByStatusHint")}
      >
        {!data || statusData.every((item) => item.value === 0) ? (
          <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
            {isLoading ? t("loading") : t("empty")}
          </div>
        ) : (
          <div className="flex h-56 flex-col items-center justify-center gap-4 sm:flex-row">
            <div className="h-40 w-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {statusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[entry.name] ?? BRAND_COLOR}
                      />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 text-sm">
              {statusData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{
                      backgroundColor: STATUS_COLORS[item.name] ?? BRAND_COLOR,
                    }}
                  />
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="ml-auto font-medium tabular-nums">
                    {formatUnits(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </ChartCard>

      <ChartCard title={t("quantityByStore")} subtitle={t("distributionHint")}>
        {!data || data.stats.quantityByStore.length === 0 ? (
          <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
            {isLoading ? t("loading") : t("empty")}
          </div>
        ) : (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.stats.quantityByStore}
                layout="vertical"
                margin={{ left: 4, right: 12 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="oklch(0.9 0.015 75)"
                />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  width={56}
                />
                <Tooltip
                  cursor={{ fill: "oklch(0.72 0.1 145 / 0.08)" }}
                  contentStyle={tooltipStyle}
                  formatter={(value) => [formatUnits(Number(value)), t("units")]}
                />
                <Bar dataKey="value" fill={STORE_COLOR} radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      <ChartCard
        title={t("quantityByBrand")}
        subtitle={t("distributionHint")}
        className="lg:col-span-2"
      >
        {!data || data.stats.quantityByBrand.length === 0 ? (
          <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
            {isLoading ? t("loading") : t("empty")}
          </div>
        ) : (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.stats.quantityByBrand}
                margin={{ left: -8, right: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="oklch(0.9 0.015 75)"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={48}
                />
                <YAxis tick={{ fontSize: 11 }} width={40} />
                <Tooltip
                  cursor={{ fill: "oklch(0.72 0.12 55 / 0.08)" }}
                  contentStyle={tooltipStyle}
                  formatter={(value) => [formatUnits(Number(value)), t("units")]}
                />
                <Bar dataKey="value" fill={BRAND_COLOR} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>
    </div>
  );
}

export function DashboardPage() {
  const t = useTranslations("dashboard");
  const tStock = useTranslations("stock");
  const { data, isLoading } = useDashboard();
  const { user } = useAuth();
  const tenantName = user?.tenant?.name;

  const healthTone =
    (data?.healthScore ?? 100) >= 80
      ? "text-success"
      : (data?.healthScore ?? 0) >= 60
        ? "text-warning"
        : "text-destructive";

  return (
    <div className="space-y-8 pb-4">
      <section
        className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-primary/12 via-card/90 to-secondary/20 p-6 shadow-sm backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-500 md:p-8"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-48 rounded-full bg-secondary/30 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <HealthRing score={data?.healthScore ?? 0} isLoading={isLoading} />
            <div className="max-w-xl">
              <Badge variant="outline" className="mb-3 bg-background/60">
                {t("referenceDate", { date: data?.referenceDate ?? "—" })}
              </Badge>
              <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                {tenantName
                  ? t("heroTitleWithTenant", { tenant: tenantName })
                  : t("title")}
              </h1>
              <p className="mt-2 text-muted-foreground md:text-base">
                {t("subtitle")}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className={cn("size-4", healthTone)} />
                  <span>
                    {t("healthScore")}:{" "}
                    <strong className={healthTone}>
                      {isLoading ? "—" : `${data?.healthScore ?? 0}%`}
                    </strong>
                  </span>
                </div>
                {!isLoading && data ? (
                  <span className="text-sm text-muted-foreground">
                    · {formatUnits(data.healthyUnits)} / {formatUnits(data.totalUnits)}{" "}
                    {t("unitsHealthy")}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <Link
            href="/operacao/estoque"
            className={cn(
              buttonVariants({ size: "lg" }),
              "shrink-0 self-start lg:self-center",
            )}
          >
            {t("viewStock")}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <KpiCard
          label={t("totalUnits")}
          value={formatUnits(data?.totalUnits ?? 0)}
          hint={t("totalUnitsHint")}
          icon={Boxes}
          isLoading={isLoading}
          delay={80}
        />
        <KpiCard
          label={t("totalLots")}
          value={data?.totalLots ?? 0}
          hint={t("totalLotsHint")}
          icon={Package}
          isLoading={isLoading}
          delay={120}
        />
        <KpiCard
          label={t("stores")}
          value={data?.storeCount ?? 0}
          hint={t("storesHint")}
          icon={Store}
          isLoading={isLoading}
          delay={160}
        />
        <KpiCard
          label={t("brands")}
          value={data?.brandCount ?? 0}
          hint={t("brandsHint")}
          icon={Tag}
          isLoading={isLoading}
          delay={200}
        />
        <KpiCard
          label={t("atRiskUnits")}
          value={formatUnits(data?.atRiskUnits ?? 0)}
          hint={t("atRiskUnitsHint")}
          icon={ShieldAlert}
          accent="text-warning"
          isLoading={isLoading}
          delay={240}
        />
        <KpiCard
          label={t("expired")}
          value={data?.expiredLots ?? 0}
          hint={t("expiredLotsHint")}
          icon={AlertTriangle}
          accent="text-destructive"
          isLoading={isLoading}
          delay={280}
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label={t("healthy")}
          value={data?.healthyLots ?? 0}
          icon={CheckCircle2}
          accent="text-success"
          isLoading={isLoading}
          delay={320}
        />
        <KpiCard
          label={t("expiringSoon")}
          value={data?.expiringSoonLots ?? 0}
          icon={Timer}
          accent="text-warning"
          isLoading={isLoading}
          delay={360}
        />
        <KpiCard
          label={t("expired")}
          value={data?.expiredLots ?? 0}
          icon={AlertTriangle}
          accent="text-destructive"
          isLoading={isLoading}
          delay={400}
        />
      </section>

      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <DashboardCharts data={data} isLoading={isLoading} />
      </section>

      <section className="grid gap-4 xl:grid-cols-5">
        <ChartCard
          title={t("priorityAlerts")}
          subtitle={t("priorityAlertsHint")}
          className="xl:col-span-3"
        >
          {(data?.priorityAlerts ?? []).length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
              <CheckCircle2 className="size-8 text-success" />
              <p className="text-sm text-muted-foreground">{t("noAlerts")}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {data?.priorityAlerts.map((alert, index) => (
                <div
                  key={alert.id}
                  className="flex flex-col gap-3 rounded-xl border border-border/60 bg-background/50 px-4 py-3 transition-colors hover:border-primary/20 sm:flex-row sm:items-center sm:justify-between"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium">{alert.productName}</p>
                      <Badge variant="outline" className="text-[11px]">
                        {formatUnits(alert.quantity)} {t("unitsShort")}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {alert.brand} · {alert.lotCode} · {alert.store} ·{" "}
                      {alert.expiryDate}
                    </p>
                  </div>
                  <Badge
                    variant={
                      alert.expiryStatus === "expired" ? "destructive" : "outline"
                    }
                    className="shrink-0 self-start sm:self-center"
                  >
                    {alert.expiryStatus === "expired"
                      ? t("expiredLabel")
                      : t("daysLeft", { days: alert.daysUntilExpiry })}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </ChartCard>

        <ChartCard
          title={t("storesAtRisk")}
          subtitle={t("storesAtRiskHint")}
          className="xl:col-span-2"
        >
          {(data?.storesAtRisk ?? []).length === 0 ? (
            <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
              {isLoading ? t("loading") : t("empty")}
            </div>
          ) : (
            <div className="space-y-3">
              {data?.storesAtRisk.map((store) => {
                const riskRatio =
                  store.totalLots > 0
                    ? Math.round((store.atRiskLots / store.totalLots) * 100)
                    : 0;

                return (
                  <div
                    key={store.name}
                    className="rounded-xl border border-border/60 bg-background/50 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="size-4 text-muted-foreground" />
                        <span className="font-medium">{store.name}</span>
                      </div>
                      <Badge
                        variant={store.expiredLots > 0 ? "destructive" : "outline"}
                      >
                        {riskRatio}%
                      </Badge>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          store.expiredLots > 0 ? "bg-destructive" : "bg-warning",
                        )}
                        style={{ width: `${riskRatio}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {t("storeRiskDetail", {
                        atRisk: store.atRiskLots,
                        total: store.totalLots,
                        units: formatUnits(store.atRiskUnits),
                      })}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </ChartCard>
      </section>

      <section>
        <ChartCard
          title={t("topProductsAtRisk")}
          subtitle={t("topProductsAtRiskHint")}
        >
          {(data?.topProductsAtRisk ?? []).length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
              {isLoading ? t("loading") : t("noAlerts")}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left text-muted-foreground">
                    <th className="pb-3 pr-4 font-medium">{tStock("product")}</th>
                    <th className="pb-3 pr-4 font-medium">{tStock("brand")}</th>
                    <th className="pb-3 pr-4 font-medium">{t("atRiskLots")}</th>
                    <th className="pb-3 pr-4 font-medium">{t("atRiskUnits")}</th>
                    <th className="pb-3 font-medium">{t("nearestExpiry")}</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.topProductsAtRisk.map((product) => (
                    <tr
                      key={`${product.productName}-${product.brand}`}
                      className="border-b border-border/40 last:border-0"
                    >
                      <td className="py-3 pr-4 font-medium">{product.productName}</td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {product.brand}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{product.lotsCount}</td>
                      <td className="py-3 pr-4 tabular-nums">
                        {formatUnits(product.atRiskUnits)}
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={
                            product.nearestExpiryDays < 0
                              ? "destructive"
                              : product.nearestExpiryDays <= 7
                                ? "outline"
                                : "secondary"
                          }
                        >
                          {product.nearestExpiryDays < 0
                            ? t("expiredLabel")
                            : t("daysLeft", { days: product.nearestExpiryDays })}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </ChartCard>
      </section>
    </div>
  );
}
