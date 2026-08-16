"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";
import MenuDecor from "@/screens/MenuDecor";
import { usePlan } from "@/lib/plan-context";
import { useSharedProps } from "@/lib/use-shared-props";

export default function MenuPage() {
  const shared = useSharedProps();
  const { events, currentEventIndex, startNewPlan, updateCurrentEvent } = usePlan();
  const router = useRouter();
  const event = events[currentEventIndex];

  useEffect(() => {
    if (!event) router.replace("/plan/new");
  }, [event, router]);

  if (!event) return null;

  return (
    <AuthGate>
      <MenuDecor
        {...shared}
        event={event}
        onDone={(updated) => {
          updateCurrentEvent(updated);
          router.push("/plan/estimate");
        }}
        onBack={() => router.push("/plan/setup")}
        onNewPlan={() => {
          startNewPlan("single");
          router.push("/plan/new");
        }}
      />
    </AuthGate>
  );
}
