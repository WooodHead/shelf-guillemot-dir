import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type BillingCycle,
  type CategoryId,
  type WikiTool,
} from "../lib/catalog";
import { PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";
import type { DiscoveredRepo } from "../worker/discovery";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startGoogleSignIn } = useAccount();

  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [pricingFilter, setPricingFilter] = useState<"all" | "commercial" | "freemium" | "oss" | "quote">("all");
  const [sortBy, setSortBy] = useState<"recommended" | "lowest" | "highest" | "name">("recommended");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [shownLimit, setShownLimit] = useState(24);

  const [members, setMembers] = useState(25);
  const [workspaces, setWorkspaces] = useState(1);
  const [storageGb, setStorageGb] = useState(100);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [presetMsg, setPresetMsg] = useState<string | null>(null);

  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredRepo[]>([]);

  useEffect(() => {
    trackEvent("directory_visit", "/", locale);
    fetch("/api/discovery/items")
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { items?: DiscoveredRepo[] } | null;
        if (d?.items) setDiscovered(d.items);
      })
      .catch(() => {});
  }, [locale]);

  const input = useMemo(() => ({ members, workspaces, storageGb, cycle }), [members, workspaces, storageGb, cycle]);
  const band = useMemo(() => middleRange(input), [input]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (pricingFilter !== "all" && it.model !== pricingFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.slug} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.oss?.repo || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "lowest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (ea === null ? 1e12 : ea) - (eb === null ? 1e12 : eb);
      });
    } else if (sortBy === "highest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (eb === null ? -1 : eb) - (ea === null ? -1 : ea);
      });
    }
    return sorted;
  }, [cat, pricingFilter, query, sortBy, input]);

  const visible = filtered.slice(0, shownLimit);
  const remaining = Math.max(0, filtered.length - visible.length);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      trackEvent("compare_added", "/", locale, { slug });
      return [...prev, slug];
    });
  };

  const handleSavePreset = async () => {
    if (!account.loggedIn) {
      setPresetMsg(m.signInRequiredPreset);
      startGoogleSignIn(window.location.href);
      return;
    }
    const label = `${members}m · ${workspaces}ws · ${storageGb}GB · ${cycle}`;
    const res = await fetch("/api/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ label, members, workspaces, storageGb, cycle }),
    });
    if (res.ok) {
      setPresetMsg(m.ctaSavedPreset);
      trackEvent("budget_saved", "/", locale, { members, workspaces, storageGb, cycle });
      window.setTimeout(() => setPresetMsg(null), 2600);
    }
  };

  const badgeClass = (model: WikiTool["model"]) => {
    if (model === "commercial") return "sg-badge sg-badge-pine";
    if (model === "freemium") return "sg-badge sg-badge-saffron";
    if (model === "oss") return "sg-badge sg-badge-ink";
    return "sg-badge sg-badge-muted";
  };

  const renderRateShort = (it: WikiTool) => {
    if (it.model === "oss") return `${it.oss?.license || "OSS"}`;
    if (!it.rate) return m.unitQuote;
    const base = cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate;
    return `${formatMoney(base)} · ${unitLabel(it.rate.unit, m)}`;
  };

  const renderEst = (it: WikiTool) => {
    const est = estimateMonthly(it, input);
    if (est === null) return "—";
    if (est === 0) return m.freeLabel;
    return `${formatMoney(est)}${m.perMoSuffix}`;
  };

  return (
    <main className="sg-shell-main">
      <div className="sg-explorer">
        <aside className="sg-sidebar" aria-label={m.sidebarFiltersTitle}>
          <div className="sg-side-panel">
            <h2 className="sg-side-title">{m.sidebarFiltersTitle}</h2>
            <div className="sg-tree" role="tablist" aria-label={m.sidebarFiltersTitle}>
              <button
                type="button"
                className={cat === "all" ? "is-active" : undefined}
                onClick={() => { setCat("all"); setShownLimit(24); }}
              >
                <span>{m.catAll}</span>
                <span className="sg-tree-cnt">{catCounts.all}</span>
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={cat === c ? "is-active" : undefined}
                  onClick={() => { setCat(c); setShownLimit(24); }}
                >
                  <span>{categoryLabel(c, m)}</span>
                  <span className="sg-tree-cnt">{catCounts[c]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sg-side-panel" aria-label={m.sidebarCalcTitle}>
            <h2 className="sg-side-title">{m.sidebarCalcTitle}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <label className="sg-field">
                <span className="sg-field-label">{m.membersLabel}</span>
                <input
                  className="sg-input sg-mono"
                  type="number"
                  min={1}
                  max={50000}
                  value={members}
                  onChange={(e) => setMembers(Math.max(1, Math.min(50000, Number(e.target.value) || 1)))}
                />
              </label>
              <label className="sg-field">
                <span className="sg-field-label">{m.workspacesLabel}</span>
                <input
                  className="sg-input sg-mono"
                  type="number"
                  min={1}
                  max={1000}
                  value={workspaces}
                  onChange={(e) => setWorkspaces(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
                />
              </label>
              <label className="sg-field">
                <span className="sg-field-label">{m.storageLabel}</span>
                <input
                  className="sg-input sg-mono"
                  type="number"
                  min={0}
                  max={100000}
                  value={storageGb}
                  onChange={(e) => setStorageGb(Math.max(0, Math.min(100000, Number(e.target.value) || 0)))}
                />
              </label>
              <div className="sg-field">
                <span className="sg-field-label">{m.cycleLabel}</span>
                <div className="sg-seg" role="group" aria-label={m.cycleLabel}>
                  <button type="button" className={cycle === "annual" ? "is-active" : undefined} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                  <button type="button" className={cycle === "monthly" ? "is-active" : undefined} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
                </div>
              </div>
              <div className="sg-side-est">
                <span className="sg-est-label">{m.estLabel} ({fmt(m.estRangeNote, { n: band.sampleCount })})</span>
                <div className="sg-est-value sg-mono">
                  {formatMoney(band.low)} – {formatMoney(band.high)}
                  <span style={{ fontSize: 13, fontWeight: 500, color: "var(--sg-ink-muted)" }}>{m.perMoSuffix}</span>
                </div>
              </div>
              <button type="button" className="sg-btn sg-btn-pine" style={{ width: "100%" }} onClick={handleSavePreset}>
                {presetMsg || m.ctaSavePreset}
              </button>
              <a
                className="sg-btn sg-btn-secondary"
                style={{ width: "100%" }}
                href={`/api/export/workbook?mode=sample&members=${members}&workspaces=${workspaces}&storageGb=${storageGb}&cycle=${cycle}`}
                onClick={() => trackEvent("sample_download", "/", locale)}
              >
                {m.ctaSample}
              </a>
            </div>
          </div>
        </aside>

        <section className="sg-workspace">
          <div className="sg-hero-line">
            <p className="sg-hero-meta">{fmt(m.badgeCount, { count: items.length })}</p>
            <h1>{m.heroTitle}</h1>
            <p>{m.heroSubtitle}</p>
          </div>

          <div className="sg-toolbar">
            <div className="sg-search-wrap">
              <i className="ri-search-line" aria-hidden="true" />
              <input
                className="sg-search"
                type="search"
                value={query}
                placeholder={m.searchPlaceholder}
                aria-label={m.searchPlaceholder}
                onChange={(e) => { setQuery(e.target.value); setShownLimit(24); }}
              />
            </div>
            <div className="sg-toolbar-right">
              <select
                className="sg-select"
                aria-label="Pricing model filter"
                value={pricingFilter}
                onChange={(e) => { setPricingFilter(e.target.value as typeof pricingFilter); setShownLimit(24); }}
              >
                <option value="all">{m.filterAllPricing}</option>
                <option value="commercial">{m.filterVerifiedUsd}</option>
                <option value="freemium">{m.filterFreemium}</option>
                <option value="oss">{m.filterOss}</option>
                <option value="quote">{m.filterQuote}</option>
              </select>
              <select
                className="sg-select"
                aria-label="Sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="recommended">{m.sortRecommended}</option>
                <option value="lowest">{m.sortLowest}</option>
                <option value="highest">{m.sortHighest}</option>
                <option value="name">{m.sortName}</option>
              </select>
              <div className="sg-view-toggle" role="group" aria-label="View mode">
                <button type="button" className={viewMode === "grid" ? "is-active" : undefined} onClick={() => setViewMode("grid")}>{m.viewGrid}</button>
                <button type="button" className={viewMode === "table" ? "is-active" : undefined} onClick={() => setViewMode("table")}>{m.viewTable}</button>
              </div>
            </div>
          </div>

          <p className="sg-count-line">{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</p>

          {filtered.length === 0 ? (
            <div className="sg-panel" style={{ textAlign: "center", padding: "36px 24px" }}>
              <p style={{ margin: "0 0 12px", color: "var(--sg-ink-muted)" }}>{m.noResults}</p>
              <button
                type="button"
                className="sg-btn sg-btn-secondary"
                onClick={() => { setCat("all"); setPricingFilter("all"); setQuery(""); setShownLimit(24); }}
              >
                {m.resetFilters}
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="sg-deck">
              {visible.map((it) => (
                <article key={it.slug} className="sg-card">
                  <img
                    className="sg-card-thumb"
                    src={previewPath(it.slug)}
                    alt={`${it.name} preview`}
                    loading="lazy"
                    width={640}
                    height={360}
                  />
                  <div className="sg-card-body">
                    <div className="sg-card-head">
                      <img className="sg-logo" src={logoPath(it.slug)} alt="" width={22} height={22} loading="lazy" />
                      <a className="sg-card-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                      <span className={badgeClass(it.model)} style={{ marginLeft: "auto" }}>{modelLabel(it.model, m)}</span>
                    </div>
                    <p className="sg-card-desc">{it.desc}</p>
                    <div className="sg-card-foot">
                      <div>
                        <span className="sg-card-est">{renderEst(it)}</span>
                        <div style={{ fontSize: 11.5, color: "var(--sg-ink-muted)" }}>{renderRateShort(it)}</div>
                      </div>
                      <div className="sg-card-links">
                        <label className="sg-check-label">
                          <input
                            type="checkbox"
                            checked={compareSlugs.includes(it.slug)}
                            onChange={() => toggleCompare(it.slug)}
                          />
                          <span>{m.btnCompare}</span>
                        </label>
                        <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="sg-table-wrap">
              <table className="sg-table">
                <thead>
                  <tr>
                    <th>{m.colPlatform}</th>
                    <th>{m.colCategory}</th>
                    <th>{m.colModel}</th>
                    <th>{m.colRate}</th>
                    <th>{m.colEstMo}</th>
                    <th>{m.colAction}</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((it) => (
                    <tr key={it.slug}>
                      <td>
                        <div className="sg-plat-row">
                          <img className="sg-logo" src={logoPath(it.slug)} alt="" width={22} height={22} loading="lazy" />
                          <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ color: "var(--sg-ink)" }}>{it.name}</a>
                        </div>
                      </td>
                      <td>{categoryLabel(it.cat, m)}</td>
                      <td><span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span></td>
                      <td className="sg-mono">{renderRateShort(it)}</td>
                      <td className="sg-mono" style={{ fontWeight: 600 }}>{renderEst(it)}</td>
                      <td>
                        <div className="sg-card-links">
                          <label className="sg-check-label">
                            <input
                              type="checkbox"
                              checked={compareSlugs.includes(it.slug)}
                              onChange={() => toggleCompare(it.slug)}
                            />
                            <span>{m.btnCompare}</span>
                          </label>
                          <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {remaining > 0 && (
            <div className="sg-load-more">
              <button type="button" className="sg-btn sg-btn-secondary" onClick={() => setShownLimit((n) => n + 24)}>
                {fmt(m.loadMore, { remaining })}
              </button>
            </div>
          )}

          {discovered.length > 0 && (
            <section className="sg-oss-section">
              <div className="sg-section-head">
                <h2>{m.ossSectionTitle}</h2>
                <p>{m.ossSectionSub}</p>
              </div>
              <div className="sg-three-col">
                {discovered.map((repo) => (
                  <article key={repo.slug} className="sg-oss-card">
                    <div className="sg-oss-top">
                      <strong>{repo.name}</strong>
                      <span className="sg-badge sg-badge-ink">{repo.license}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: "var(--sg-ink-muted)", flex: 1 }}>{repo.description}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "var(--sg-ink-muted)" }}>
                      <span className="sg-mono">{repo.stars.toLocaleString("en-US")} {m.starsLabel}</span>
                      <a href={repo.githubUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{m.openRepo}</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <aside className="sg-disclaimer">
            <strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}
          </aside>
        </section>
      </div>

      {compareSlugs.length > 0 && (
        <div className="sg-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          {compareSlugs.length === 2 && (
            <a className="sg-btn sg-btn-pine" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>
              {m.compareBarOpen}
            </a>
          )}
          <button type="button" className="sg-btn sg-btn-secondary" onClick={() => setCompareSlugs([])}>
            {m.compareBarClear}
          </button>
        </div>
      )}
    </main>
  );
}
