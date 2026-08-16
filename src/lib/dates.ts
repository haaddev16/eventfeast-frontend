export function formatEventDate(value?: string | null): string {
  if (!value) return "";
  const iso = value.slice(0, 10);
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const EVENT_DURATION_MINUTES = 4 * 60

export const EVENT_TIME_SLOTS = [
  { start: "10:00", end: "14:00" },
  { start: "12:30", end: "16:30" },
  { start: "14:00", end: "18:00" },
  { start: "17:00", end: "21:00" },
  { start: "18:00", end: "22:00" },
  { start: "19:00", end: "23:00" },
  { start: "20:00", end: "00:00" },
] as const

function parseMinutes(hhmm: string): number {
  const [hours, minutes] = hhmm.slice(0, 5).split(":").map(Number);
  return hours * 60 + minutes;
}

export function durationMinutes(start: string, end: string): number {
  let startM = parseMinutes(start);
  let endM = parseMinutes(end);
  if (endM <= startM) endM += 24 * 60;
  return endM - startM;
}

export function addMinutesToTime(hhmm: string, minutesToAdd: number): string {
  const total = (parseMinutes(hhmm) + minutesToAdd + 24 * 60) % (24 * 60);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function formatTime(value?: string | null): string {
  if (!value) return "";
  const [hours, minutes] = value.slice(0, 5).split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return "";
  const parsed = new Date();
  parsed.setHours(hours, minutes, 0, 0);
  return parsed.toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit" });
}

export function formatEventTimeRange(start?: string | null, end?: string | null): string {
  const from = formatTime(start);
  const to = formatTime(end);
  if (!from || !to) return "";
  return `${from} – ${to}`;
}

export function formatDuration(start: string, end: string): string {
  const minutes = durationMinutes(start, end);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours && rest) return `${hours}h ${rest}m`;
  if (hours) return `${hours} hour${hours === 1 ? "" : "s"}`;
  return `${rest} min`;
}

export function formatEventDetails(ev: {
  eventDate?: string | null;
  eventStartTime?: string | null;
  eventEndTime?: string | null;
}): string {
  const parts = [formatEventDate(ev.eventDate), formatEventTimeRange(ev.eventStartTime, ev.eventEndTime)].filter(
    Boolean
  );
  return parts.join(" · ");
}

export function formatGuestWhen(ev: {
  guestCount?: number;
  eventDate?: string | null;
  eventStartTime?: string | null;
  eventEndTime?: string | null;
}): string {
  const guests =
    typeof ev.guestCount === "number" ? `${ev.guestCount.toLocaleString()} guests` : "";
  return [guests, formatEventDetails(ev)].filter(Boolean).join(" · ");
}
