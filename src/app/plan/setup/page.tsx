"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthGate from "@/components/AuthGate";
import EventSetup from "@/screens/EventSetup";
import { usePlan } from "@/lib/plan-context";
import { useSharedProps } from "@/lib/use-shared-props";

export default function EventSetupPage() {
  const shared = useSharedProps();
  const { events, currentEventIndex, planType, startNewPlan, addEvent, updateCurrentEvent } = usePlan();
  const router = useRouter();
  const event = events[currentEventIndex];

  useEffect(() => {
    if (events.length === 0) router.replace("/plan/new");
  }, [events.length, router]);

  if (!event) return null;

  return (
    <AuthGate>
      <EventSetup
        {...shared}
        event={event}
        eventIndex={currentEventIndex}
        totalEvents={events.length}
        planType={planType}
        onDone={(updated) => {
          updateCurrentEvent(updated);
          router.push("/plan/menu");
        }}
        onNewPlan={() => {
          startNewPlan("single");
          router.push("/plan/new");
        }}
        onAddEvent={
          planType === "multi"
            ? () => {
                addEvent();
                router.push("/plan/setup");
              }
            : undefined
        }
      />
    </AuthGate>
  );
}
