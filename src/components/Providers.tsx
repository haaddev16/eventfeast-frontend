"use client";

import { AuthProvider } from "@/lib/auth-context";
import { CatalogProvider } from "@/lib/catalog-context";
import { PlanProvider } from "@/lib/plan-context";
import { ThemeProvider } from "@/lib/theme-context";
import GoldCursor from "@/components/GoldCursor";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CatalogProvider>
          <PlanProvider>
            <GoldCursor />
            {children}
          </PlanProvider>
        </CatalogProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
