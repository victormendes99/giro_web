"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Boxes,
  Building2,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Package,
  Settings2,
  Shield,
  Store,
  Users,
  ArrowLeftRight,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

type NavLink = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
};

const adminLinks: NavLink[] = [
  { href: "/admin/empresa", labelKey: "company", icon: Building2 },
  { href: "/admin/parametros", labelKey: "parameters", icon: Settings2 },
  { href: "/admin/usuarios", labelKey: "users", icon: Users },
  { href: "/admin/roles", labelKey: "roles", icon: Shield },
  { href: "/admin/lojas", labelKey: "stores", icon: Store },
];

const operationLinks: NavLink[] = [
  { href: "/operacao/produtos", labelKey: "products", icon: Package },
  { href: "/operacao/estoque", labelKey: "stock", icon: Warehouse },
  {
    href: "/operacao/movimentacoes",
    labelKey: "movements",
    icon: ArrowLeftRight,
  },
];

function NavItem({
  href,
  label,
  icon: Icon,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
        active
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/75 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span>{label}</span>
    </Link>
  );
}

function NavGroup({
  title,
  icon: Icon,
  links,
  defaultOpen,
  onNavigate,
}: {
  title: string;
  icon: LucideIcon;
  links: NavLink[];
  defaultOpen: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isChildActive = links.some(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
  );
  const [open, setOpen] = useState(defaultOpen || isChildActive);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-sidebar-foreground/90 transition-colors hover:bg-sidebar-accent/60">
        <Icon className="size-4 shrink-0" />
        <span className="flex-1 text-left">{title}</span>
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-1 space-y-0.5 pl-2">
        {links.map((link) => (
          <NavItem
            key={link.href}
            href={link.href}
            label={t(link.labelKey)}
            icon={link.icon}
            onNavigate={onNavigate}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const { user, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    onNavigate?.();
    router.replace("/login");
  }

  return (
    <>
      <div className="mb-4 px-2.5 pt-1">
        <Link href="/dashboard" onClick={onNavigate} className="flex items-center gap-2.5">
          <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10 ring-1 ring-border/60">
            {user?.tenant?.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.tenant.logoUrl}
                alt={user.tenant.name}
                className="size-full object-cover"
              />
            ) : (
              <span className="text-sm font-semibold text-primary">
                {(user?.tenant?.name ?? tCommon("appName")).charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate font-heading text-base font-semibold tracking-tight text-primary">
              {user?.tenant?.name ?? tCommon("appName")}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {tCommon("appName")}
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
        <NavItem
          href="/dashboard"
          label={t("dashboard")}
          icon={LayoutDashboard}
          onNavigate={onNavigate}
        />

        <div className="mt-3 space-y-1">
          <NavGroup
            title={t("administration")}
            icon={Boxes}
            links={adminLinks}
            defaultOpen
            onNavigate={onNavigate}
          />
          <NavGroup
            title={t("operations")}
            icon={Package}
            links={operationLinks}
            defaultOpen
            onNavigate={onNavigate}
          />
        </div>
      </nav>

      <Separator className="my-3" />

      <div className="flex items-center justify-between gap-1 px-1">
        <div className="flex items-center gap-0.5">
          <ThemeToggle />
          <LocaleSwitcher />
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <LogOut className="size-3.5" />
          {tCommon("logout")}
        </Button>
      </div>
    </>
  );
}

export function AppSidebar({
  mobileOpen,
  onMobileOpenChange,
}: {
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}) {
  return (
    <>
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px]"
            aria-label="Close"
            onClick={() => onMobileOpenChange(false)}
          />
          <aside className="absolute top-4 bottom-4 left-4 flex w-[15.5rem] flex-col rounded-2xl border border-sidebar-border bg-sidebar p-3 shadow-xl animate-in slide-in-from-left-4 duration-200">
            <SidebarBody onNavigate={() => onMobileOpenChange(false)} />
          </aside>
        </div>
      ) : null}

      <aside className="fixed top-4 bottom-4 left-4 z-40 hidden w-[15.5rem] flex-col rounded-2xl border border-sidebar-border bg-sidebar/90 p-3 shadow-lg backdrop-blur-md supports-backdrop-filter:bg-sidebar/80 md:flex">
        <SidebarBody />
      </aside>
    </>
  );
}
