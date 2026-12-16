"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
import { useUpdateTenant } from "@/features/tenants/hooks/use-tenant";
import {
  updateTenantSchema,
  type UpdateTenantFormValues,
} from "@/features/tenants/schemas/tenant-schema";
import { useAuth } from "@/providers/auth-provider";

export function TenantProfilePage() {
  const t = useTranslations("tenant");
  const tCommon = useTranslations("common");
  const { user } = useAuth();
  const updateMutation = useUpdateTenant();

  const form = useForm<UpdateTenantFormValues>({
    resolver: zodResolver(updateTenantSchema),
    defaultValues: {
      name: user?.tenant?.name ?? "",
      logoUrl: user?.tenant?.logoUrl ?? "",
    },
  });

  useEffect(() => {
    if (user?.tenant) {
      form.reset({
        name: user.tenant.name,
        logoUrl: user.tenant.logoUrl ?? "",
      });
    }
  }, [user?.tenant, form]);

  const previewName = form.watch("name");
  const previewLogo = form.watch("logoUrl");

  async function onSubmit(values: UpdateTenantFormValues) {
    try {
      await updateMutation.mutateAsync({
        name: values.name,
        logoUrl: values.logoUrl.trim() || null,
      });
      toast.success(t("saved"));
    } catch {
      toast.error(t("saveError"));
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          {t("title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("subtitle")}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <Card className="border-border/70 bg-card/80">
          <CardHeader>
            <CardTitle className="text-base">{t("branding")}</CardTitle>
            <CardDescription>{t("brandingHint")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label htmlFor="tenant-name">{t("companyName")}</Label>
                <Input id="tenant-name" {...form.register("name")} />
                {form.formState.errors.name ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.name.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tenant-logo">{t("logoUrl")}</Label>
                <Input
                  id="tenant-logo"
                  placeholder="/tenants/mercado-aurora.svg"
                  {...form.register("logoUrl")}
                />
                <p className="text-xs text-muted-foreground">{t("logoHint")}</p>
                {form.formState.errors.logoUrl ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.logoUrl.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? tCommon("loading") : t("save")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/80">
          <CardHeader>
            <CardTitle className="text-base">{t("preview")}</CardTitle>
            <CardDescription>{t("previewHint")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/60 px-3 py-3">
              <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10">
                {previewLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewLogo}
                    alt={previewName || t("companyName")}
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-semibold text-primary">
                    {(previewName || "G").charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {previewName || t("companyName")}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user?.tenant_id}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
