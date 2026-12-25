import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  members: number;
  workspaces: number;
  storageGb: number;
  cycle: BillingCycle;
  persona: string;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "notion-vs-confluence", a: "notion", b: "confluence", title: "Notion vs Confluence", focus: "All-in-one AI workspace seats vs Atlassian wiki tiers" },
  { slug: "notion-vs-slite", a: "notion", b: "slite", title: "Notion vs Slite", focus: "Broad workspace vs verified team wiki plans" },
  { slug: "notion-vs-fibery", a: "notion", b: "fibery", title: "Notion vs Fibery", focus: "General docs and wiki vs connected database workspace" },
  { slug: "confluence-vs-slite", a: "confluence", b: "slite", title: "Confluence vs Slite", focus: "Enterprise Jira-linked spaces vs clean wiki seats" },
  { slug: "confluence-vs-slab", a: "confluence", b: "slab", title: "Confluence vs Slab", focus: "Atlassian suite pricing vs modern quote wiki" },
  { slug: "confluence-vs-nuclino", a: "confluence", b: "nuclino", title: "Confluence vs Nuclino", focus: "300-user tier discounts vs lightweight team boards" },
  { slug: "slite-vs-tettra", a: "slite", b: "tettra", title: "Slite vs Tettra", focus: "AI-verified wiki vs Slack-first Q&A seats" },
  { slug: "coda-vs-notion", a: "coda", b: "notion", title: "Coda vs Notion", focus: "Maker-based docs vs per-member wiki pricing" },
  { slug: "craft-do-vs-notion", a: "craft-do", b: "notion", title: "Craft vs Notion", focus: "Low-cost team document seats vs broad suite" },
  { slug: "obsidian-sync-vs-capacities", a: "obsidian-sync", b: "capacities", title: "Obsidian Sync vs Capacities", focus: "Local Markdown sync seats vs flat object wiki" },
  { slug: "tana-inc-vs-heptabase", a: "tana-inc", b: "heptabase", title: "Tana vs Heptabase", focus: "Supertag team seats vs flat visual whiteboard wiki" },
  { slug: "papyrs-vs-confluence", a: "papyrs", b: "confluence", title: "Papyrs vs Confluence", focus: "Flat-tier team wiki vs per-user Atlassian seats" },
  { slug: "zoho-wiki-vs-confluence", a: "zoho-wiki", b: "confluence", title: "Zoho Learn vs Confluence", focus: "Budget per-user learning wiki vs Standard spaces" },
  { slug: "trainual-vs-whale-io", a: "trainual", b: "whale-io", title: "Trainual vs Whale", focus: "Annual-minimum SOP seats vs flat creator tiers" },
  { slug: "trainual-vs-waybook", a: "trainual", b: "waybook", title: "Trainual vs Waybook", focus: "Per-member minimum vs flat core playbook fee" },
  { slug: "scribehow-vs-tango-us", a: "scribehow", b: "tango-us", title: "Scribe vs Tango", focus: "SOP auto-capture Pro Team vs Pro seat pricing" },
  { slug: "scribehow-vs-guidde", a: "scribehow", b: "guidde", title: "Scribe vs Guidde", focus: "Published $13 seat rate vs custom video SOP quote" },
  { slug: "waybook-vs-screensteps", a: "waybook", b: "screensteps", title: "Waybook vs ScreenSteps", focus: "SMB flat playbook vs annual call-center SOP plan" },
  { slug: "whale-io-vs-process-st", a: "whale-io", b: "process-st", title: "Whale vs Process Street", focus: "Flat SOP hub vs checklist workflow quote" },
  { slug: "helpjuice-vs-document360", a: "helpjuice", b: "document360", title: "Helpjuice vs Document360", focus: "Flat 30/100/unlimited KB vs custom enterprise quote" },
  { slug: "helpjuice-vs-knowledgeowl", a: "helpjuice", b: "knowledgeowl", title: "Helpjuice vs KnowledgeOwl", focus: "$249 30-user tier vs $100 flat KB baseline" },
  { slug: "archbee-vs-helpdocs", a: "archbee", b: "helpdocs", title: "Archbee vs HelpDocs", focus: "Developer & wiki flat tier vs hosted self-service KB" },
  { slug: "proprofs-kb-vs-helpcrunch-kb", a: "proprofs-kb", b: "helpcrunch-kb", title: "ProProfs KB vs HelpCrunch", focus: "Per-author annual fee vs entry flat KB tier" },
  { slug: "tettra-vs-kipwise", a: "tettra", b: "kipwise", title: "Tettra vs Kipwise", focus: "10-user seat minimum vs flat per-workspace Slack hub" },
  { slug: "klutch-app-vs-guru", a: "klutch-app", b: "guru", title: "Klutch vs Guru", focus: "$5/mo starter KB vs enterprise custom AI knowledge" },
  { slug: "connecteam-vs-papyrs", a: "connecteam", b: "papyrs", title: "Connecteam vs Papyrs", focus: "Frontline 30-user flat tier vs hosted intranet wiki" },
  { slug: "myaskai-vs-customgpt", a: "myaskai", b: "customgpt", title: "MyAskAI vs CustomGPT.ai", focus: "Annual RAG assistant vs $89.10-$99 flat knowledge bot" },
  { slug: "chatbase-vs-customgpt", a: "chatbase", b: "customgpt", title: "Chatbase vs CustomGPT.ai", focus: "Hobby $32/mo entry vs Standard $89.10/mo RAG bot" },
  { slug: "appflowy-oss-vs-docmost-oss", a: "appflowy-oss", b: "docmost-oss", title: "AppFlowy vs Docmost", focus: "AGPL-3.0 workspace vs Confluence-style self-hosted wiki" },
  { slug: "bookstack-oss-vs-wikijs-oss", a: "bookstack-oss", b: "wikijs-oss", title: "BookStack vs Wiki.js", focus: "MIT simple book wiki vs AGPL-3.0 multi-auth wiki" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "seed-10m-1ws-annual", title: "Seed team · 10 members (annual)", members: 10, workspaces: 1, storageGb: 50, cycle: "annual", persona: "Early startup centralizing product specs and onboarding docs" },
  { slug: "seed-10m-1ws-monthly", title: "Seed team · 10 members (monthly)", members: 10, workspaces: 1, storageGb: 50, cycle: "monthly", persona: "Flexible month-to-month wiki trial without annual lock-in" },
  { slug: "agency-15m-3ws-annual", title: "Agency · 15 members · 3 spaces", members: 15, workspaces: 3, storageGb: 100, cycle: "annual", persona: "Client-facing agency separating internal SOPs and playbooks" },
  { slug: "agency-15m-3ws-monthly", title: "Agency · 15 members · 3 spaces (mo)", members: 15, workspaces: 3, storageGb: 100, cycle: "monthly", persona: "Short-term project workspaces billed monthly" },
  { slug: "smb-25m-1ws-annual", title: "SMB ops · 25 members (annual)", members: 25, workspaces: 1, storageGb: 150, cycle: "annual", persona: "Operations team rolling out SOP playbooks and checklists" },
  { slug: "smb-25m-1ws-monthly", title: "SMB ops · 25 members (monthly)", members: 25, workspaces: 1, storageGb: 150, cycle: "monthly", persona: "SMB comparing monthly seat burn vs annual savings" },
  { slug: "growth-50m-2ws-annual", title: "Growth org · 50 members (annual)", members: 50, workspaces: 2, storageGb: 300, cycle: "annual", persona: "Two-department wiki covering engineering and HR policies" },
  { slug: "growth-50m-2ws-monthly", title: "Growth org · 50 members (monthly)", members: 50, workspaces: 2, storageGb: 300, cycle: "monthly", persona: "Evaluating quarterly scaling before signing yearly seats" },
  { slug: "support-40m-2ws-annual", title: "Support desk · 40 members (annual)", members: 40, workspaces: 2, storageGb: 200, cycle: "annual", persona: "Customer support and internal QA knowledge base team" },
  { slug: "support-40m-2ws-monthly", title: "Support desk · 40 members (monthly)", members: 40, workspaces: 2, storageGb: 200, cycle: "monthly", persona: "Seasonal support team staffing on monthly billing" },
  { slug: "frontline-30m-1ws-annual", title: "Frontline · 30 members (annual)", members: 30, workspaces: 1, storageGb: 120, cycle: "annual", persona: "Retail or field team using mobile intranet and checklists" },
  { slug: "frontline-60m-2ws-annual", title: "Frontline · 60 members (annual)", members: 60, workspaces: 2, storageGb: 250, cycle: "annual", persona: "Multi-site operator comparing flat-tier intranet hubs" },
  { slug: "midmarket-100m-3ws-annual", title: "Mid-market · 100 members (annual)", members: 100, workspaces: 3, storageGb: 500, cycle: "annual", persona: "Company-wide wiki, SOP, and IT knowledge hub rollout" },
  { slug: "midmarket-100m-3ws-monthly", title: "Mid-market · 100 members (monthly)", members: 100, workspaces: 3, storageGb: 500, cycle: "monthly", persona: "High-seat monthly baseline before procurement discount" },
  { slug: "multiunit-150m-5ws-annual", title: "Multi-unit · 150 members · 5 spaces", members: 150, workspaces: 5, storageGb: 750, cycle: "annual", persona: "Regional units maintaining isolated policy and SOP spaces" },
  { slug: "scaleup-200m-4ws-annual", title: "Scale-up · 200 members (annual)", members: 200, workspaces: 4, storageGb: 1000, cycle: "annual", persona: "Post-Series B org evaluating Confluence vs Notion vs flat KB" },
  { slug: "scaleup-200m-4ws-monthly", title: "Scale-up · 200 members (monthly)", members: 200, workspaces: 4, storageGb: 1000, cycle: "monthly", persona: "Monthly cash-flow ceiling check for 200-seat knowledge tools" },
  { slug: "enterprise-300m-5ws-annual", title: "Enterprise · 300 members (annual)", members: 300, workspaces: 5, storageGb: 2000, cycle: "annual", persona: "Matches Confluence published 300-user annual tier benchmark" },
  { slug: "enterprise-500m-8ws-annual", title: "Enterprise · 500 members (annual)", members: 500, workspaces: 8, storageGb: 5000, cycle: "annual", persona: "Large org benchmarking per-seat vs flat unlimited KB tiers" },
  { slug: "solo-1m-1ws-annual", title: "Solo operator · 1 member (annual)", members: 1, workspaces: 1, storageGb: 20, cycle: "annual", persona: "Founder or consultant keeping personal SOPs and research" },
  { slug: "studio-5m-2ws-annual", title: "Small studio · 5 members (annual)", members: 5, workspaces: 2, storageGb: 40, cycle: "annual", persona: "Compact team choosing between Sync, Craft, and Slite" },
  { slug: "ai-search-25m-1ws-annual", title: "AI answers · 25 members (annual)", members: 25, workspaces: 1, storageGb: 250, cycle: "annual", persona: "Pairing an internal wiki with flat-tier RAG Q&A bots" },
  { slug: "ai-search-75m-3ws-annual", title: "AI answers · 75 members (annual)", members: 75, workspaces: 3, storageGb: 600, cycle: "annual", persona: "Evaluating per-workspace vs flat AI knowledge assistants" },
  { slug: "oss-compare-100m-3ws-annual", title: "OSS vs SaaS · 100 members (annual)", members: 100, workspaces: 3, storageGb: 500, cycle: "annual", persona: "Comparing $0 clean-SPDX license cost against seat-based SaaS" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "internal-wiki-and-team-docs-pricing-2026",
    titleEn: "2026 Internal Wiki & Team Docs Pricing Guide",
    titleZh: "2026 企业内部维基与团队文档定价指南",
    summaryEn: "Seat math across Notion, Confluence (300-user tier), Slite Basic/Pro, Fibery, Craft, Obsidian Sync, and flat-tier wikis.",
    summaryZh: "对比 Notion、Confluence、Slite 基础版与专业版、Fibery、Craft、Obsidian Sync 及包月维基的席位成本。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "sop-playbook-and-kb-pricing-2026",
    titleEn: "2026 SOP Playbook & Knowledge Base Pricing Guide",
    titleZh: "2026 标准操作手册（SOP）与知识库定价指南",
    summaryEn: "Minimum commitments, creator fees, and flat team caps across Trainual, Whale, Scribe, Tango, Waybook, ScreenSteps, Helpjuice, and Archbee.",
    summaryZh: "拆解 Trainual、Whale、Scribe、Tango、Waybook、ScreenSteps、Helpjuice 与 Archbee 的最低年付及席位费用。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "intranet-and-enterprise-search-pricing-2026",
    titleEn: "2026 Employee Intranet & Enterprise Search Pricing Guide",
    titleZh: "2026 员工内网与企业搜索定价指南",
    summaryEn: "Published flat-tier frontline hubs and AI answer bots vs enterprise quote-only platforms such as Guru, Glean, and Staffbase.",
    summaryZh: "对比公开包月的一线员工内网与问答助手，以及 Guru、Glean、Staffbase 等定制询价平台。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "open-source-wiki-and-kb-audit-2026",
    titleEn: "2026 Open-Source Wiki & Knowledge Base SPDX Audit",
    titleZh: "2026 开源维基与知识库 SPDX 许可核验报告",
    summaryEn: "All 13 clean-SPDX self-hosted repositories (349,458 combined stars), archived flags, and 5 excluded NOASSERTION projects.",
    summaryZh: "盘点 13 个明确 SPDX 许可的开源维基与知识库项目（合计 349,458 星标）、归档状态及 5 个排除项。",
    publishedDate: "2026-12-25",
  },
];
