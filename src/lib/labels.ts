import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: CategoryId, m: Messages): string {
  if (cat === "internal-wiki") return m.catWiki;
  if (cat === "sop-playbooks") return m.catSop;
  if (cat === "knowledge-base") return m.catKb;
  if (cat === "employee-intranet") return m.catIntranet;
  return m.catSearch;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(unit: RateCard["unit"] | "oss" | "quote", m: Messages): string {
  if (unit === "per_member") return m.unitPerMember;
  if (unit === "per_workspace") return m.unitPerWorkspace;
  if (unit === "flat_tier") return m.unitFlatTier;
  if (unit === "oss") return m.modelOss;
  return m.unitQuote;
}
