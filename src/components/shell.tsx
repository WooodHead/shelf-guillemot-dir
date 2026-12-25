import type { ReactNode } from "react";
import {
  buildLocaleSwitchHref,
  LOCALE_DESCRIPTORS,
  localizePath,
  saveLocalePreference,
  SUPPORTED_LOCALES,
  type SiteLocale,
} from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";

export function SiteShell(props: {
  locale: SiteLocale;
  barePath: string;
  searchStr?: string;
  m: Messages;
  children: ReactNode;
}) {
  const { locale, barePath, searchStr = "", m, children } = props;
  const navItems = [
    { href: "/", label: m.navDirectory, match: (p: string) => p === "/" || p.startsWith("/tools/") },
    { href: "/compare", label: m.navCompare, match: (p: string) => p.startsWith("/compare") },
    { href: "/budget", label: m.navBudget, match: (p: string) => p.startsWith("/budget") },
    { href: "/guides", label: m.navGuides, match: (p: string) => p.startsWith("/guides") },
    { href: "/pricing", label: m.navPricing, match: (p: string) => p === "/pricing" || p === "/export" },
    { href: "/submit", label: m.navSubmit, match: (p: string) => p === "/submit" },
    { href: "/account", label: m.navAccount, match: (p: string) => p === "/account" },
  ];

  const handleLocaleChange = (nextLoc: string) => {
    saveLocalePreference("sg_locale", nextLoc);
    window.location.assign(buildLocaleSwitchHref(barePath, searchStr, nextLoc));
  };

  return (
    <>
      <header className="sg-header">
        <div className="sg-header-inner">
          <a className="sg-brand" href={localizePath("/", locale)}>
            <span className="sg-monogram" aria-hidden="true">SG</span>
            <span>{m.brandName}</span>
          </a>

          <nav className="sg-nav" aria-label="Primary">
            {navItems.map((it) => (
              <a
                key={it.href}
                href={localizePath(it.href, locale)}
                className={it.match(barePath) ? "is-active" : undefined}
              >
                {it.label}
              </a>
            ))}
          </nav>

          <div className="sg-header-actions">
            <select
              className="sg-locale-select"
              aria-label="Language"
              value={locale}
              onChange={(e) => handleLocaleChange(e.target.value)}
            >
              {SUPPORTED_LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_DESCRIPTORS[code].nativeLabel}
                </option>
              ))}
            </select>
            <a className="sg-btn sg-btn-pine" href={localizePath("/export", locale)}>
              {m.ctaWorkbook}
            </a>
          </div>
        </div>
      </header>

      {children}

      <footer className="sg-footer">
        <div className="sg-footer-inner">
          <span>
            <strong>{m.brandName}</strong> · {m.footerTagline}
          </span>
          <div className="sg-footer-links">
            <a href={localizePath("/privacy", locale)}>{m.footerPrivacy}</a>
            <a href={localizePath("/terms", locale)}>{m.footerTerms}</a>
            <a href={localizePath("/refund", locale)}>{m.footerRefund}</a>
            <a href={localizePath("/media-credits", locale)}>{m.footerCredits}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
