"use client";

import { useState, type ReactNode } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-full flex-1">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.93_0.04_55/_0.45),_transparent_45%),radial-gradient(ellipse_at_bottom_left,_oklch(0.92_0.04_145/_0.35),_transparent_40%)] dark:bg-[radial-gradient(ellipse_at_top_right,_oklch(0.32_0.05_55/_0.25),_transparent_45%),radial-gradient(ellipse_at_bottom_left,_oklch(0.28_0.04_145/_0.2),_transparent_40%)]" />
      <AppSidebar
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
      />
      <div className="relative flex min-h-full flex-col gap-4 py-4 pl-4 pr-4 md:pl-[17.5rem] md:pr-4 lg:pr-6 xl:pr-8">
        <AppHeader onOpenMenu={() => setMobileOpen(true)} />
        <main className="w-full min-w-0 flex-1 rounded-2xl border border-border/60 bg-card/40 p-5 shadow-sm backdrop-blur-sm md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
