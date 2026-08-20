import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Masthead,
  Ticker,
  Footer,
  Diamond,
  type LiveMode,
  type TickerItem,
} from "./components/chrome";
import {
  Lead,
  StoryGrid,
  StatsBand,
  Radar,
  FeedStatusStrip,
  LiveLead,
  LiveGrid,
  LoadingSkeleton,
} from "./components/sections";
import {
  FEEDS,
  loadFeed,
  mergeArticles,
  leadScore,
  truncate,
  type Article,
  type FeedStatus,
} from "./feeds";
import { TICKER, COMPILED_AT } from "./data";

export default function App() {
  const [feedStates, setFeedStates] = useState<FeedStatus[]>(() =>
    FEEDS.map((def) => ({ def, state: "loading" as const, count: 0 })),
  );
  const [articles, setArticles] = useState<Article[]>([]);
  const [phase, setPhase] = useState<LiveMode>("loading");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const hadLiveRef = useRef(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    setFeedStates(
      FEEDS.map((def) => ({ def, state: "loading" as const, count: 0 })),
    );
    const results = await Promise.allSettled(
      FEEDS.map(async (def, idx) => {
        try {
          const arts = await loadFeed(def);
          setFeedStates((prev) =>
            prev.map((f, i) =>
              i === idx ? { ...f, state: "ok" as const, count: arts.length } : f,
            ),
          );
          return arts;
        } catch {
          setFeedStates((prev) =>
            prev.map((f, i) =>
              i === idx ? { ...f, state: "fail" as const, count: 0 } : f,
            ),
          );
          return [] as Article[];
        }
      }),
    );
    const merged = mergeArticles(
      results
        .filter((r): r is PromiseFulfilledResult<Article[]> => r.status === "fulfilled")
        .map((r) => r.value),
    );
    if (merged.length >= 3) {
      setArticles(merged);
      setPhase("live");
      hadLiveRef.current = true;
    } else if (!hadLiveRef.current) {
      setPhase("fallback");
    }
    setLastUpdated(new Date());
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
    const id = window.setInterval(load, 5 * 60 * 1000);
    return () => window.clearInterval(id);
  }, [load]);

  const tickerItems: TickerItem[] = useMemo(() => {
    if (phase !== "live") return TICKER.map((t) => ({ label: t }));
    return articles.slice(0, 14).map((a) => ({
      label: `${a.feedName.split(" · ")[0].toUpperCase()} · ${truncate(a.title, 88)}`,
      href: a.link,
    }));
  }, [articles, phase]);

  const lead = useMemo(() => {
    if (articles.length === 0) return null;
    const recent = articles.filter(
      (a) => !a.date || Date.now() - a.date.getTime() < 36 * 3600000,
    );
    const pool = recent.length > 0 ? recent : articles;
    return pool.slice().sort((a, b) => leadScore(b) - leadScore(a))[0];
  }, [articles]);

  const latest = useMemo(
    () => articles.filter((a) => a.id !== lead?.id).slice(0, 8),
    [articles, lead],
  );

  const sourcesOnline = feedStates.filter((f) => f.state === "ok").length;
  const feedsOnline = feedStates
    .filter((f) => f.state === "ok")
    .map((f) => f.def.name);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* fundo ambiente em camadas */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="bg-grid absolute inset-0" />
        <div className="glow -top-40 left-[-10%] h-[520px] w-[520px] bg-signal/15" />
        <div
          className="glow right-[-12%] top-1/3 h-[460px] w-[460px] bg-amber/10"
          style={{ animationDelay: "-8s" }}
        />
        <div
          className="glow bottom-[-20%] left-1/3 h-[500px] w-[500px] bg-mint/10"
          style={{ animationDelay: "-15s" }}
        />
        <div className="noise absolute inset-0" />
      </div>

      <div className="relative z-10">
        <Ticker items={tickerItems} />
        <Masthead
          mode={phase}
          sourcesOnline={sourcesOnline}
          sourcesTotal={FEEDS.length}
        />
        <FeedStatusStrip
          feeds={feedStates}
          lastUpdated={lastUpdated}
          onRefresh={load}
          refreshing={refreshing}
        />

        {phase === "loading" && <LoadingSkeleton />}

        {phase === "live" && lead && (
          <>
            <LiveLead lead={lead} latest={latest} />
            <LiveGrid articles={articles} />
          </>
        )}

        {phase === "fallback" && (
          <>
            <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
              <div className="flex items-start gap-4 border-2 border-amber/60 bg-amber/10 px-5 py-4">
                <Diamond className="mt-1.5 h-3 w-3 shrink-0 text-amber" />
                <p className="text-sm leading-relaxed text-paper/90">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amber">
                    Modo offline · snapshot {COMPILED_AT}
                  </span>
                  <br />
                  Os feeds RSS não responderam agora (rede instável ou bloqueio
                  do navegador). Você está lendo a edição editorial compilada —
                  cada pauta leva à busca correspondente no Google Notícias.
                  Tente o botão “atualizar” acima.
                </p>
              </div>
            </div>
            <Lead />
            <StoryGrid />
            <StatsBand />
          </>
        )}

        <Radar />
        <Footer mode={phase} feedsOnline={feedsOnline} />
      </div>
    </div>
  );
}
