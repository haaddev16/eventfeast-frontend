"use client";

import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";
import NewPlan from "@/screens/NewPlan";
import { usePlan } from "@/lib/plan-context";
import { useSharedProps } from "@/lib/use-shared-props";
import type { PlanType } from "@/types";

export default function NewPlanPage() {
  const shared = useSharedProps();
  const { startNewPlan } = usePlan();
  const router = useRouter();

  const onSelect = (type: PlanType) => {
    startNewPlan(type);
    router.push("/plan/setup");
  };

  return (
    <AuthGate>
      <NewPlan
        {...shared}
        onSelect={onSelect}
        onNewPlan={() => {
          startNewPlan("single");
          router.push("/plan/new");
        }}
      />
    </AuthGate>
  );
}
