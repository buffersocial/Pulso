import { useCountUp, useReveal } from "../hooks";
import {
  CATEGORIES,
  STORIES,
  LEAD,
  STATS,
  RADAR,
  type Story,
  type CategoryId,
} from "../data";
import {
  Reveal,
  SectionHead,
  ImpactMeter,
  ArrowNE,
  Diamond,
} from "./chrome";
import {
  FEED_BADGE,
  timeAgoPt,
  truncate,
  googleNewsUrl,
  type Article,
  type FeedStatus,
} from "../feeds";

/* ------------------------------- Lead story -------------------------------- */
export function Lead() {
  const { ref, inView } = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id="manchete"
      className={`rv ${inView ? "is-in" : ""} mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8`}
    >
      <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
        {/* coluna principal */}
        <div>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-signal">
            <span className="pulse-dot" />
            {LEAD.kicker}
          </p>

          <h2 className="mt-5 font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-bold leading-[1.02] tracking-tight">
            {LEAD.lines.map((line, i) => (
              <span key={line} className="mask-line">
                <span
                  style={{ transitionDelay: `${120 + i * 130}ms` }}
                  className={i === 1 ? "text-amber italic" : undefined}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/85">
            {LEAD.standfirst}
          </p>

          <div className="mt-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fog">
              Por que importa
            </p>
            <ul className="mt-4 space-y-3 border-l-2 border-signal/60 pl-5">
              {LEAD.whyItMatters.map((w, i) => (
                <li
                  key={i}
                  className={`rv ${inView ? "is-in" : ""} flex items-start gap-3 text-[15px] leading-relaxed text-paper/80`}
                  style={{ transitionDelay: `${300 + i * 110}ms` }}
                >
                  <Diamond className="mt-[7px] h-2 w-2 shrink-0 text-signal" />
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {LEAD.tags.map((t) => (
              <span
                key={t}
                className="border border-line-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-fog transition-colors hover:border-signal/60 hover:text-paper"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-fog/70">
            {LEAD.source}
          </p>
        </div>

        {/* coluna sticky — fatos-chave */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Reveal delay={180}>
            <div className="border border-line bg-ink-2/80">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
                  Fatos-chave
                </p>
                <Diamond className="h-2 w-2 text-amber" />
              </div>
              <ol className="divide-y divide-line-soft">
                {LEAD.keyFacts.map((f) => (
                  <li
                    key={f.date}
                    className="group flex gap-4 px-5 py-4 transition-colors hover:bg-ink-3/50"
                  >
                    <span className="w-16 shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber">
                      {f.date}
                    </span>
                    <p className="text-sm leading-relaxed text-paper/85">
                      {f.text}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="border-t border-line px-5 py-4">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
                    Impacto global
                  </p>
                  <p className="font-display text-xl font-bold text-signal">
                    {LEAD.impact}
                    <span className="text-xs font-normal text-fog">/10</span>
                  </p>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden bg-ink-3">
                  <div
                    className="h-full bg-gradient-to-r from-amber to-signal transition-[width] duration-[1400ms] ease-out"
                    style={{ width: inView ? `${LEAD.impact * 10}%` : "0%" }}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-fog">
                  Estimativa editorial com base na cobertura das últimas 24 h —
                  o conflito é hoje o principal vetor de risco geopolítico e
                  econômico do planeta.
                </p>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}

/* ------------------------------- Story grid -------------------------------- */
function StoryRow({
  story,
  index,
  globalIndex,
}: {
  story: Story;
  index: number;
  globalIndex: number;
}) {
  const cat = CATEGORIES.find((c) => c.id === story.category)!;
  return (
    <Reveal
      delay={(index % 2) * 90}
      className={story.wide ? "md:col-span-2" : ""}
    >
      <a
        href={googleNewsUrl(story.title)}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
      <article
        className={`story-row group relative h-full border border-line-soft border-l-2 bg-ink-2/70 p-6 ${
          story.wide ? "sm:p-8" : ""
        }`}
        style={{ borderLeftColor: cat.cssVar }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-fog/70">
            {String(globalIndex).padStart(2, "0")}
          </span>
          <span
            className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${cat.accent} ${cat.chipBorder} ${cat.chipBg}`}
          >
            {story.tag}
          </span>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-fog/70">
            {story.time}
          </span>
        </div>

        <h3
          className={`mt-4 font-display font-semibold leading-snug tracking-tight ${
            story.wide ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          <span className="u-sweep">{story.title}</span>
        </h3>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fog">
          {story.summary}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <ImpactMeter level={story.impact} barClass={cat.bar} />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog/70">
            {story.source}
          </span>
        </div>

        <span className={`row-arrow absolute bottom-5 right-5 ${cat.accent}`}>
          <ArrowNE className="h-4 w-4" />
        </span>
      </article>
      </a>
    </Reveal>
  );
}

export function StoryGrid() {
  let offset = 0;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
      {CATEGORIES.map((cat) => {
        const stories = STORIES.filter((s) => s.category === cat.id);
        const start = offset;
        offset += stories.length;
        return (
          <section key={cat.id} id={cat.id} className="pt-14">
            <SectionHead
              no={cat.no}
              title={cat.title}
              note={cat.note}
              accent={cat.accent}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {stories.map((s, i) => (
                <StoryRow
                  key={s.id}
                  story={s}
                  index={i}
                  globalIndex={start + i + 1}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------- Stats band -------------------------------- */
function Stat({
  value,
  prefix,
  suffix,
  label,
  source,
  index,
}: {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  source: string;
  index: number;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const n = useCountUp(value, inView, 1500 + index * 150);
  return (
    <div
      ref={ref}
      className={`rv ${inView ? "is-in" : ""} group border-l-2 border-ink/20 pl-4 transition-transform duration-300 hover:-translate-y-1`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <p className="font-display text-4xl font-black tracking-tight tabular-nums sm:text-5xl">
        {prefix}
        {n.toLocaleString("pt-BR")}
        <span className="text-2xl sm:text-3xl">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium leading-snug">{label}</p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
        {source}
      </p>
    </div>
  );
}

export function StatsBand() {
  return (
    <section className="mt-20 border-y-4 border-double border-line bg-amber text-ink">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <Reveal>
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Os números do dia
            </h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
              dados que explicam as manchetes
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-5">
          {STATS.map((s, i) => (
            <Stat key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Radar ---------------------------------- */
function RadarIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} radar-sweep`} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="12" y1="12" x2="12" y2="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Radar() {
  return (
    <section id="radar" className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-line pb-4">
          <div className="flex items-end gap-4">
            <span className="font-mono text-sm text-sky">05</span>
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                No radar
              </h2>
              <p className="mt-1 text-sm text-fog">
                O que acompanhar nos próximos dias — antes de virar manchete
              </p>
            </div>
          </div>
          <span className="text-sky">
            <RadarIcon className="h-10 w-10" />
          </span>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RADAR.map((r, i) => (
          <Reveal key={r.topic} delay={(i % 3) * 100}>
            <article className="group h-full border border-line-soft bg-ink-2/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky/60">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky">
                  {r.when}
                </span>
                <span className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, d) => (
                    <span
                      key={d}
                      className={`h-1.5 w-1.5 rounded-full ${
                        d < r.heat ? "bg-sky" : "bg-line"
                      }`}
                    />
                  ))}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
                <span className="u-sweep">{r.topic}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">{r.text}</p>
              <span className="row-arrow mt-4 inline-block text-sky">
                <ArrowNE className="h-4 w-4" />
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================= LIVE (via RSS) =============================== */

/* ---------------------------- Barra de fontes ------------------------------ */
export function FeedStatusStrip({
  feeds,
  lastUpdated,
  onRefresh,
  refreshing,
}: {
  feeds: FeedStatus[];
  lastUpdated: Date | null;
  onRefresh: () => void;
  refreshing: boolean;
}) {
  return (
    <div className="border-b border-line-soft bg-ink-2/50">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3 sm:px-8">
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-fog sm:inline">
          Sintonia
        </span>
        <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {feeds.map((f) => (
            <span
              key={f.def.id}
              title={f.state === "fail" ? `${f.def.name} — fora do ar agora` : f.def.name}
              className={`flex shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                f.state === "ok"
                  ? "border-mint/40 bg-mint/5 text-mint"
                  : f.state === "fail"
                    ? "border-signal/40 bg-signal/5 text-signal/80 line-through decoration-signal/50"
                    : "border-amber/40 bg-amber/5 text-amber animate-pulse"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  f.state === "ok" ? "bg-mint" : f.state === "fail" ? "bg-signal" : "bg-amber"
                }`}
              />
              {f.def.name}
              {f.state === "ok" && <span className="text-paper/70">· {f.count}</span>}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {lastUpdated && (
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-fog md:inline">
              atualizado {timeAgoPt(lastUpdated)}
            </span>
          )}
          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            className="group flex items-center gap-2 border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-mint hover:text-mint disabled:opacity-50"
          >
            <svg
              viewBox="0 0 16 16"
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : "transition-transform duration-500 group-hover:rotate-180"}`}
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 1.5v3h-3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {refreshing ? "atualizando" : "atualizar"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Manchete ao vivo --------------------------- */
export function LiveLead({ lead, latest }: { lead: Article; latest: Article[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-4 pt-12 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
        <Reveal>
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-signal">
              <span className="pulse-dot" />
              Manchete agora · {lead.feedName}
            </p>
            <a
              href={lead.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 block"
            >
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-bold leading-[1.04] tracking-tight">
                <span className="u-sweep decoration-2 underline-offset-4">
                  {lead.title}
                </span>
              </h2>
            </a>
            {lead.desc && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/85">
                {truncate(lead.desc, 260)}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={lead.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta flex items-center gap-3 border-2 border-signal bg-signal/10 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal transition-all hover:bg-signal hover:text-ink"
              >
                Ler no veículo original
                <ArrowNE className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </a>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
                {lead.date ? timeAgoPt(lead.date) : "publicado hoje"} ·{" "}
                <span className="text-paper/80">{lead.feedName}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <aside className="lg:sticky lg:top-20">
            <div className="border border-line bg-ink-2/80">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
                  Últimas agora
                </p>
                <Diamond className="h-2 w-2 text-amber" />
              </div>
              <ol className="divide-y divide-line-soft">
                {latest.map((a, i) => (
                  <li key={a.id}>
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex gap-4 px-5 py-3.5 transition-colors hover:bg-ink-3/50"
                    >
                      <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-amber">
                        {timeAgoPt(a.date)}
                      </span>
                      <span>
                        <span className="block text-sm font-medium leading-snug text-paper/90 transition-colors group-hover:text-amber">
                          {truncate(a.title, 90)}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-fog/70">
                          {a.feedName.split(" · ")[0]}
                        </span>
                      </span>
                      {i === 0 && (
                        <ArrowNE className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 text-amber opacity-0 transition-opacity group-hover:opacity-100" />
                      )}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- Grade ao vivo ------------------------------ */
function LiveCard({ a, index }: { a: Article; index: number }) {
  const cat = CATEGORIES.find((c) => c.id === a.category)!;
  return (
    <Reveal delay={(index % 2) * 90}>
      <a
        href={a.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        <article
          className="story-row group relative h-full border border-line-soft border-l-2 bg-ink-2/70 p-6"
          style={{ borderLeftColor: cat.cssVar }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${FEED_BADGE[a.feedId] ?? "border-line text-fog"}`}
            >
              {a.feedName.split(" · ")[0]}
            </span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-fog/70">
              {timeAgoPt(a.date)}
            </span>
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight">
            <span className="u-sweep">{a.title}</span>
          </h3>
          {a.desc && (
            <p className="mt-3 text-sm leading-relaxed text-fog">
              {truncate(a.desc, 170)}
            </p>
          )}
          <span className={`row-arrow absolute bottom-5 right-5 ${cat.accent}`}>
            <ArrowNE className="h-4 w-4" />
          </span>
        </article>
      </a>
    </Reveal>
  );
}

export function LiveGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
      {CATEGORIES.map((cat) => {
        const items = articles
          .filter((a) => a.category === (cat.id as CategoryId))
          .slice(0, 6);
        return (
          <section key={cat.id} id={cat.id} className="pt-14">
            <SectionHead
              no={cat.no}
              title={cat.title}
              note={`${items.length} manchetes capturadas dos feeds · últimas primeiro`}
              accent={cat.accent}
            />
            {items.length === 0 ? (
              <p className="border border-dashed border-line px-5 py-8 text-center font-mono text-xs uppercase tracking-[0.16em] text-fog">
                Nenhuma manchete desta seção nos feeds conectados agora
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((a, i) => (
                  <LiveCard key={a.id} a={a} index={i} />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/* -------------------------------- Skeletons --------------------------------- */
export function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8" aria-hidden="true">
      <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
        <div>
          <div className="h-3 w-56 animate-pulse bg-ink-3" />
          <div className="mt-6 space-y-3">
            <div className="h-12 w-full animate-pulse bg-ink-3" />
            <div className="h-12 w-4/5 animate-pulse bg-ink-3" />
            <div className="h-12 w-3/5 animate-pulse bg-ink-3" />
          </div>
          <div className="mt-6 space-y-2">
            <div className="h-4 w-full animate-pulse bg-ink-3/70" />
            <div className="h-4 w-5/6 animate-pulse bg-ink-3/70" />
          </div>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse bg-ink-3/70" />
          ))}
        </div>
      </div>
      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-40 animate-pulse bg-ink-3/60" />
        ))}
      </div>
      <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-fog">
        Sintonizando 10 veículos via RSS público…
      </p>
    </div>
  );
}
