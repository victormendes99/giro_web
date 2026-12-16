"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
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
import { useLogin } from "@/features/auth/hooks/use-login";
import {
  loginSchema,
  type LoginInput,
} from "@/features/auth/schemas/login-schema";

export function LoginForm() {
  const t = useTranslations("login");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const loginMutation = useLogin();

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@giro.app",
      password: "giro123",
    },
  });

  async function onSubmit(values: LoginInput) {
    try {
      await loginMutation.mutateAsync(values);
      router.replace("/dashboard");
    } catch {
      toast.error(t("error"));
    }
  }

  return (
    <div className="relative flex min-h-full flex-1 items-center justify-center px-4 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.92_0.05_55/_0.55),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_oklch(0.9_0.05_145/_0.4),_transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,_oklch(0.35_0.06_55/_0.35),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_oklch(0.3_0.05_145/_0.3),_transparent_50%)]" />

      <div className="absolute top-4 right-4 z-10 flex items-center gap-1">
        <ThemeToggle />
        <LocaleSwitcher />
      </div>

      <Card className="relative z-10 w-full max-w-md border-border/70 bg-card/90 shadow-xl backdrop-blur-sm">
        <CardHeader className="space-y-3 text-center">
          <CardTitle className="font-heading text-4xl font-semibold tracking-tight text-primary">
            {tCommon("appName")}
          </CardTitle>
          <div className="space-y-1">
            <p className="text-lg font-medium text-foreground">{t("title")}</p>
            <CardDescription>{t("subtitle")}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="email">{t("email")}</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                {...form.register("email")}
              />
              {form.formState.errors.email ? (
                <p className="text-xs text-destructive">
                  {form.formState.errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("password")}</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                {...form.register("password")}
              />
              {form.formState.errors.password ? (
                <p className="text-xs text-destructive">
                  {form.formState.errors.password.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? tCommon("loading") : t("submit")}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              {t("hint")}
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
