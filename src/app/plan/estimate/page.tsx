"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";
import EstimateResult from "@/screens/EstimateResult";
import { api } from "@/lib/api";
import { toCalculatePayload } from "@/lib/mappers";
import { usePlan } from "@/lib/plan-context";
import { useSharedProps } from "@/lib/use-shared-props";

export default function EstimatePage() {
  const shared = useSharedProps();
  const { events, planType, startNewPlan, addEvent } = usePlan();
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    if (events.length === 0) {
      router.replace("/plan/new");
      return;
    }
    const payload = toCalculatePayload(planType, events);
    if (payload.events.length === 0) return;
    void api.post("/estimate/calculate", payload).catch(() => {
      /* display still uses the same PRD formula locally */
    });
  }, [events, planType, router]);

  if (events.length === 0) return null;

  return (
    <AuthGate>
      {error && (
        <div className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700 border border-red-200">
          {error}
        </div>
      )}
      <EstimateResult
        {...shared}
        events={events}
        planType={planType}
        onSave={async () => {
          setError("");
          const payload = toCalculatePayload(planType, events);
          if (payload.events.length === 0) {
            setError("Add at least one menu item before saving.");
            throw new Error("empty");
          }
          await api.post("/plans/save", payload);
        }}
        onNewPlan={() => {
          startNewPlan("single");
          router.push("/plan/new");
        }}
        onAddEvent={() => {
          addEvent();
          router.push("/plan/setup");
        }}
      />
    </AuthGate>
  );
}
