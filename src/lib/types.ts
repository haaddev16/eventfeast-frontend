export type Screen = "landing" | "auth" | "new-plan" | "event-setup" | "menu-decor" | "estimate" | "dashboard";
export type PlanType = "single" | "multi";
export type DecorPackage = "none" | "basic" | "standard" | "premium";

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  perPersonQty: number;
  perPersonPrice: number;
  serves?: number;
  packPrice?: number;
  flavors?: string[];
}

export interface SelectedItem extends CatalogItem {
  isCustom?: boolean;
  flavor?: string;
}

export interface EventConfig {
  id: string;
  eventType: string;
  eventDate: string;
  eventStartTime: string;
  eventEndTime: string;
  guestCount: number;
  selectedItems: SelectedItem[];
  decorPackage: DecorPackage;
}

export interface SavedPlan {
  id: string;
  planType: PlanType;
  events: EventConfig[];
  createdAt: string;
  grandTotal: number;
}

export interface SharedProps {
  navigate: (screen: Screen) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  isLoggedIn: boolean;
  userName: string;
  onLogout: () => void;
}

export interface DecorPackageInfo {
  key: string;
  label: string;
  cost: number;
  range: string;
  description: string;
  icon: string;
}

export const SCREEN_PATHS: Record<Screen, string> = {
  landing: "/",
  auth: "/auth",
  "new-plan": "/plan/new",
  "event-setup": "/plan/setup",
  "menu-decor": "/plan/menu",
  estimate: "/plan/estimate",
  dashboard: "/dashboard",
};
