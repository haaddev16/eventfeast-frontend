import type { CatalogItem } from "@/types";

export const DRINK_FLAVORS = ["Coke", "Sprite", "Marinda", "Zero Sprite/Coke"] as const;

export const CATALOG_EXTRAS: Record<string, Partial<CatalogItem>> = {
  "1.5 Ltr Bottle": {
    serves: 3,
    packPrice: 160,
    flavors: [...DRINK_FLAVORS],
  },
};

export function withCatalogExtras<T extends CatalogItem>(item: T): T {
  const extra = CATALOG_EXTRAS[item.name];
  return extra ? { ...item, ...extra } : item;
}

export function servingQty(item: Pick<CatalogItem, "perPersonQty" | "serves">, guests: number): number {
  if (item.serves && item.serves > 0) return Math.ceil(guests / item.serves);
  return item.perPersonQty * guests;
}

export function servingCost(
  item: Pick<CatalogItem, "perPersonPrice" | "serves" | "packPrice">,
  guests: number
): number {
  if (item.serves && item.packPrice) return Math.ceil(guests / item.serves) * item.packPrice;
  return item.perPersonPrice * guests;
}

export function servingLabel(item: CatalogItem): string {
  if (item.serves) return `1 ${item.unit} / ${item.serves} persons`;
  return `${item.perPersonQty} ${item.unit}/person`;
}

export function servingPriceLabel(item: CatalogItem): { amount: number; suffix: string } {
  if (item.packPrice) return { amount: item.packPrice, suffix: "per bottle" };
  return { amount: item.perPersonPrice, suffix: "per person" };
}
