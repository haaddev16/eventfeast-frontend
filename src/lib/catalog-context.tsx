"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DECOR_PACKAGES as FALLBACK_DECOR, CATEGORIES as FALLBACK_CATEGORIES, EVENT_TYPES as FALLBACK_TYPES, MENU_CATALOG as FALLBACK_MENU } from "@/data/catalog";
import { api } from "@/lib/api";
import { withCatalogExtras } from "@/lib/serving";
import type { CatalogItem } from "@/types";

export type DecorMap = typeof FALLBACK_DECOR;

interface CatalogApiItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  per_person_quantity: number | string;
  per_person_price: number | string;
}

interface CatalogApiDecor {
  key: "basic" | "standard" | "premium";
  label: string;
  cost: number;
  range: string;
  description: string;
  icon: string;
}

interface CatalogApiResponse {
  items: CatalogApiItem[];
  categories: string[];
  decor_packages: CatalogApiDecor[];
  event_types: string[];
}

interface CatalogContextValue {
  items: CatalogItem[];
  categories: string[];
  eventTypes: string[];
  decorPackages: DecorMap;
  loaded: boolean;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

function overlayDecor(packages: CatalogApiDecor[]): DecorMap {
  const next = { ...FALLBACK_DECOR };
  for (const pkg of packages) {
    if (pkg.key in next) {
      next[pkg.key] = {
        ...next[pkg.key],
        label: pkg.label,
        price: pkg.cost,
        range: pkg.range,
        description: pkg.description,
        icon: pkg.icon,
      };
    }
  }
  return next;
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CatalogItem[]>(FALLBACK_MENU);
  const [categories, setCategories] = useState<string[]>([...FALLBACK_CATEGORIES]);
  const [eventTypes, setEventTypes] = useState<string[]>([...FALLBACK_TYPES]);
  const [decorPackages, setDecorPackages] = useState<DecorMap>(FALLBACK_DECOR);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await api.get<CatalogApiResponse>("/catalog");
        if (cancelled) return;
        setItems(
          data.items.map((item) =>
            withCatalogExtras({
              id: item.id,
              name: item.name,
              category: item.category,
              unit: item.unit === "pieces" ? "pcs" : item.unit,
              perPersonQty: Number(item.per_person_quantity),
              perPersonPrice: Number(item.per_person_price),
            })
          )
        );
        setCategories(data.categories);
        setEventTypes(data.event_types);
        setDecorPackages(overlayDecor(data.decor_packages));
      } catch {
        /* keep PRD fallback catalog */
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({ items, categories, eventTypes, decorPackages, loaded }),
    [items, categories, eventTypes, decorPackages, loaded]
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used within CatalogProvider");
  return ctx;
}
