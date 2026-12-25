import { useRouterState } from "@tanstack/react-router";
import { extractLocaleFromPathname, localizePath } from "../lib/i18n-prefix-seo";

export function MissingPage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const loc = extractLocaleFromPathname(pathname);
  const isZh = loc === "zh" || loc === "zh-tw";
  return (
    <main className="sg-shell-main" style={{ paddingTop: 72, paddingBottom: 96, textAlign: "center" }}>
      <div className="sg-panel" style={{ maxWidth: 480, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, marginBottom: 10 }}>
          {isZh ? "未找到该页面（404）" : "Page not found (404)"}
        </h1>
        <p style={{ color: "var(--sg-ink-muted)", marginBottom: 20 }}>
          {isZh
            ? "您访问的地址在 ShelfGuillemot 中不存在。"
            : "The route you requested does not exist on ShelfGuillemot."}
        </p>
        <a className="sg-btn sg-btn-pine" href={localizePath("/", loc)}>
          {isZh ? "返回目录首页" : "Return to directory"}
        </a>
      </div>
    </main>
  );
}
