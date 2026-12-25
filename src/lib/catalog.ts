import rawCatalog from "../data/catalog.json";

export type CategoryId =
  | "internal-wiki"
  | "sop-playbooks"
  | "knowledge-base"
  | "employee-intranet"
  | "enterprise-search";

export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface RateCard {
  unit: "per_member" | "per_workspace" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface OssInfo {
  repo: string;
  license: string;
  stars: number;
  pushedAt: string;
  archived?: boolean;
}

export interface WikiTool {
  slug: string;
  name: string;
  cat: CategoryId;
  model: PricingModel;
  desc: string;
  url: string;
  pricingUrl: string;
  rate: RateCard | null;
  oss?: OssInfo | null;
}

export interface EstimateInputs {
  members: number;
  workspaces: number;
  storageGb: number;
  cycle: BillingCycle;
}

export const CATEGORIES: CategoryId[] = [
  "internal-wiki",
  "sop-playbooks",
  "knowledge-base",
  "employee-intranet",
  "enterprise-search",
];

const catalogData = rawCatalog as { verifiedDate: string; items: WikiTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: WikiTool[] = catalogData.items;
export const pricedItems: WikiTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, WikiTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: WikiTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const base = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_member") {
    return Math.round(input.members * base * 100) / 100;
  }
  if (r.unit === "per_workspace") {
    return Math.round(input.workspaces * base * 100) / 100;
  }
  return Math.round(base * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}

export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items
    .filter((it) => it.rate !== null && it.model !== "oss")
    .map((it) => estimateMonthly(it, input))
    .filter((v): v is number => v !== null && v > 0)
    .sort((a, b) => a - b);
  if (vals.length < 4) return { low: 0, high: 0, sampleCount: vals.length };
  return {
    low: Math.round(vals[Math.floor(vals.length * 0.2)]),
    high: Math.round(vals[Math.floor(vals.length * 0.8)]),
    sampleCount: vals.length,
  };
}

export function logoPath(slug: string): string {
  return `/media/items/logos/${slug}.png`;
}

export function previewPath(slug: string): string {
  return `/media/items/previews/${slug}.jpg`;
}
