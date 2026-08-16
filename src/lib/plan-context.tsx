"use client";

import { createContext, useCallback, useContext, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { EventConfig, PlanType } from "@/types";

interface PlanContextValue {
  planType: PlanType;
  events: EventConfig[];
  currentEventIndex: number;
  setPlanType: (type: PlanType) => void;
  setEvents: Dispatch<SetStateAction<EventConfig[]>>;
  setCurrentEventIndex: (index: number) => void;
  startNewPlan: (type: PlanType) => void;
  addEvent: () => void;
  updateCurrentEvent: (event: EventConfig) => void;
  resetPlan: () => void;
}

const PlanContext = createContext<PlanContextValue | null>(null);

function blankEvent(): EventConfig {
  return {
    id: crypto.randomUUID(),
    eventType: "",
    eventDate: "",
    eventStartTime: "",
    eventEndTime: "",
    guestCount: 100,
    selectedItems: [],
    decorPackage: "none",
  };
}

export function PlanProvider({ children }: { children: ReactNode }) {
  const [planType, setPlanType] = useState<PlanType>("single");
  const [events, setEvents] = useState<EventConfig[]>([]);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);

  const startNewPlan = useCallback((type: PlanType) => {
    setPlanType(type);
    setEvents([blankEvent()]);
    setCurrentEventIndex(0);
  }, []);

  const addEvent = useCallback(() => {
    setCurrentEventIndex(events.length)
    setEvents((prev) => [...prev, blankEvent()])
  }, [events.length])

  const updateCurrentEvent = useCallback((event: EventConfig) => {
    setEvents((prev) => {
      const next = [...prev];
      next[currentEventIndex] = event;
      return next;
    });
  }, [currentEventIndex]);

  const resetPlan = useCallback(() => {
    setEvents([]);
    setCurrentEventIndex(0);
  }, []);

  const value = useMemo(
    () => ({
      planType,
      events,
      currentEventIndex,
      setPlanType,
      setEvents,
      setCurrentEventIndex,
      startNewPlan,
      addEvent,
      updateCurrentEvent,
      resetPlan,
    }),
    [planType, events, currentEventIndex, startNewPlan, addEvent, updateCurrentEvent, resetPlan]
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used within PlanProvider");
  return ctx;
}
