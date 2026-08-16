import type { DecorPackage, EventConfig, PlanType, SavedPlan, SelectedItem } from "@/types";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function toCalculatePayload(planType: PlanType, events: EventConfig[]) {
  return {
    plan_type: planType,
    events: events
      .filter((ev) => ev.eventType && ev.selectedItems.length > 0)
      .map((ev) => ({
        event_type: ev.eventType,
        event_date: ev.eventDate || null,
        event_start_time: ev.eventStartTime || null,
        event_end_time: ev.eventEndTime || null,
        guest_count: ev.guestCount,
        decor_package: ev.decorPackage === "none" ? null : ev.decorPackage,
        items: ev.selectedItems.map((item) => ({
          catalog_item_id: !item.isCustom && UUID_RE.test(item.id) ? item.id : null,
          name: item.flavor ? `${item.name} (${item.flavor})` : item.name,
          category: item.category,
          per_person_quantity: item.perPersonQty,
          unit: item.unit === "pcs" ? "pieces" : item.unit,
          per_person_price: item.packPrice && item.serves
            ? Number((item.packPrice / item.serves).toFixed(2))
            : item.perPersonPrice,
        })),
      })),
  };
}

interface HistoryEvent {
  id: string;
  event_type: string;
  event_date?: string | null;
  event_start_time?: string | null;
  event_end_time?: string | null;
  guest_count: number;
  decor_package: string | null;
  items: Array<{
    id: string;
    name: string;
    category: string;
    unit: string;
    per_person_quantity: number | string;
    per_person_price: number | string;
    is_custom: boolean;
  }>;
}

export interface HistoryPlan {
  id: string;
  plan_type: PlanType;
  created_at: string;
  grand_total: number | string;
  events: HistoryEvent[];
}

export function toSavedPlan(plan: HistoryPlan): SavedPlan {
  return {
    id: plan.id,
    planType: plan.plan_type,
    createdAt: plan.created_at,
    grandTotal: Number(plan.grand_total),
    events: plan.events.map(
      (ev): EventConfig => ({
        id: ev.id,
        eventType: ev.event_type,
        eventDate: ev.event_date ? String(ev.event_date).slice(0, 10) : "",
        eventStartTime: ev.event_start_time ? String(ev.event_start_time).slice(0, 5) : "",
        eventEndTime: ev.event_end_time ? String(ev.event_end_time).slice(0, 5) : "",
        guestCount: ev.guest_count,
        decorPackage: (ev.decor_package || "none") as DecorPackage,
        selectedItems: ev.items.map(
          (item): SelectedItem => ({
            id: item.id,
            name: item.name,
            category: item.category,
            unit: item.unit === "pieces" ? "pcs" : item.unit,
            perPersonQty: Number(item.per_person_quantity),
            perPersonPrice: Number(item.per_person_price),
            isCustom: item.is_custom,
          })
        ),
      })
    ),
  };
}
