"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";
import Dashboard from "@/screens/Dashboard";
import { api } from "@/lib/api";
import { toSavedPlan, type HistoryPlan } from "@/lib/mappers";
import { usePlan } from "@/lib/plan-context";
import { useSharedProps } from "@/lib/use-shared-props";
import type { SavedPlan } from "@/types";

export default function DashboardPage() {
  const shared = useSharedProps();
  const { startNewPlan } = usePlan();
  const router = useRouter();
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await api.get<HistoryPlan[]>("/plans");
        if (!cancelled) setSavedPlans(rows.map(toSavedPlan));
      } catch {
        if (!cancelled) setSavedPlans([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AuthGate>
      <Dashboard
        {...shared}
        savedPlans={savedPlans}
        onNewPlan={() => {
          startNewPlan("single");
          router.push("/plan/new");
        }}
      />
    </AuthGate>
  );
}
