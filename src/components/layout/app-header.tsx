"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu } from "lucide-react";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/providers/auth-provider";

const titleByPath: Record<string, string> = {
  "/dashboard": "dashboard",
  "/admin/usuarios": "users",
  "/admin/roles": "roles",
  "/admin/lojas": "stores",
  "/admin/empresa": "company",
  "/admin/parametros": "parameters",
  "/operacao/produtos": "products",
  "/operacao/estoque": "stock",
  "/operacao/movimentacoes": "movements",
};

type AppHeaderProps = {
  onOpenMenu?: () => void;
};

export function AppHeader({ onOpenMenu }: AppHeaderProps) {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const { user } = useAuth();

  const titleKey = titleByPath[pathname] ?? "dashboard";
  const section =
    pathname.startsWith("/admin")
      ? tNav("administration")
      : pathname.startsWith("/operacao")
        ? tNav("operations")
        : null;

  const tenantName = user?.tenant?.name ?? tCommon("appName");
  const tenantLogo = user?.tenant?.logoUrl;

  return (
    <header className="flex h-14 items-center gap-3 rounded-2xl border border-border/60 bg-card/80 px-3 shadow-sm backdrop-blur-md supports-backdrop-filter:bg-card/70 md:px-5">
      <Button
        variant="ghost"
        size="icon-sm"
        className="md:hidden"
        aria-label={tCommon("appName")}
        onClick={onOpenMenu}
      >
        <Menu className="size-4" />
      </Button>

      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10 ring-1 ring-border/60">
          {tenantLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={tenantLogo}
              alt={tenantName}
              className="size-full object-cover"
            />
          ) : (
            <span className="text-sm font-semibold text-primary">
              {tenantName.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold tracking-tight md:text-base">
            {tenantName}
          </p>
          <p className="truncate text-[11px] text-muted-foreground">
            {section ? `${section} · ${tNav(titleKey)}` : tNav(titleKey)}
          </p>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <ThemeToggle />
        <LocaleSwitcher />
        <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />
        <div className="hidden min-w-0 items-center gap-2.5 sm:flex">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
            {(user?.name ?? "G").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium leading-tight">
              {user?.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
