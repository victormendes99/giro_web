"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useExpiryParams,
  useUpdateExpiryParams,
} from "@/features/expiry-params/hooks/use-expiry-params";
import {
  updateExpiryParamsSchema,
  type UpdateExpiryParamsFormValues,
} from "@/features/expiry-params/schemas/expiry-params-schema";
import { thresholdsToDays } from "@/lib/expiry-thresholds";

export function ExpiryParamsPage() {
  const t = useTranslations("expiryParams");
  const tCommon = useTranslations("common");
  const tStock = useTranslations("stock");
  const { data, isLoading } = useExpiryParams();
  const updateMutation = useUpdateExpiryParams();

  const form = useForm<UpdateExpiryParamsFormValues>({
    resolver: zodResolver(updateExpiryParamsSchema),
    defaultValues: {
      thresholds: data?.thresholds,
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({ thresholds: data.thresholds });
    }
  }, [data, form]);

  const preview = thresholdsToDays(
    form.watch("thresholds") ?? data?.thresholds ?? {
      ok: { value: 2, unit: "months" },
      warning: { value: 1, unit: "months" },
    },
  );

  async function onSubmit(values: UpdateExpiryParamsFormValues) {
    try {
      await updateMutation.mutateAsync(values);
      toast.success(t("saved"));
    } catch {
      toast.error(t("saveError"));
    }
  }

  function renderThresholdField(
    prefix: "thresholds.ok" | "thresholds.warning",
    label: string,
  ) {
    const valueField = `${prefix}.value` as const;
    const unitField = `${prefix}.unit` as const;
    const statusKey = prefix.split(".")[1] as "ok" | "warning";
    const valueError = form.formState.errors.thresholds?.[statusKey]?.value;

    return (
      <div className="space-y-2">
        <Label>{label}</Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={1}
            className="w-24"
            disabled={isLoading}
            {...form.register(valueField, { valueAsNumber: true })}
          />
          <Select
            value={form.watch(unitField)}
            disabled={isLoading}
            onValueChange={(value) => {
              if (!value) return;
              form.setValue(unitField, value as "days" | "months", {
                shouldDirty: true,
              });
            }}
          >
            <SelectTrigger className="w-[8.5rem]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="days">{t("unitDays")}</SelectItem>
              <SelectItem value="months">{t("unitMonths")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {valueError ? (
          <p className="text-xs text-destructive">
            {valueError.message === "okMustBeGreaterThanWarning"
              ? t("okMustBeGreaterThanWarning")
              : valueError.message}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          {t("title")}
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
          {t("subtitle")}
        </p>
      </header>

      <Card className="border-border/70 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base">{t("howItWorks")}</CardTitle>
          <CardDescription>{t("howItWorksHint")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge variant="secondary">{tStock("expired")}</Badge>
          <span className="text-sm text-muted-foreground">{t("expiredRule")}</span>
          <Badge variant="outline">{tStock("warning")}</Badge>
          <span className="text-sm text-muted-foreground">{t("warningRule")}</span>
          <Badge>{tStock("ok")}</Badge>
          <span className="text-sm text-muted-foreground">{t("okRule")}</span>
        </CardContent>
      </Card>

      <Card className="max-w-2xl border-border/70 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base">{t("settingsTitle")}</CardTitle>
          <CardDescription>{t("settingsHint")}</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {t("loading")}
            </p>
          ) : (
            <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid gap-6 sm:grid-cols-2">
                {renderThresholdField("thresholds.ok", tStock("ok"))}
                {renderThresholdField("thresholds.warning", tStock("warning"))}
              </div>

              <p className="rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-muted-foreground">
                {t("preview", {
                  ok: preview.okDays,
                  warning: preview.warningDays,
                })}
              </p>

              <Button
                type="submit"
                disabled={!form.formState.isDirty || updateMutation.isPending}
              >
                {updateMutation.isPending ? tCommon("loading") : t("save")}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
