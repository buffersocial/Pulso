import type { CSSProperties, ReactNode } from "react";
import { useNow, useReveal, useScramble, usePrefersReducedMotion } from "../hooks";
import { TICKER, SOURCES, COMPILED_AT } from "../data";

/* ---------------------------------- Reveal --------------------------------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <div
      id={id}
      ref={ref}
      className={`rv ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------- Small pieces ------------------------------ */
export function ArrowNE({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path
        d="M4 12 L12 4 M6.2 4 H12 V9.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Diamond({ className = "w-2 h-2" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" className={className} aria-hidden="true">
      <rect
        x="2.4"
        y="2.4"
        width="5.2"
        height="5.2"
        transform="rotate(45 5 5)"
        fill="currentColor"
      />
    </svg>
  );
}

export function ImpactMeter({
  level,
  barClass,
  label = true,
}: {
  level: number;
  barClass: string;
  label?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
          impacto
        </span>
      )}
      <span className="inline-flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rotate-45 ${
              i < level ? barClass : "bg-transparent border border-line"
            }`}
          />
        ))}
      </span>
    </span>
  );
}

export function SectionHead({
  no,
  title,
  note,
  accent,
}: {
  no: string;
  title: string;
  note: string;
  accent: string;
}) {
  return (
    <Reveal className="mb-8">
      <div className="flex items-end justify-between gap-6 border-b border-line pb-4">
        <div className="flex items-end gap-4">
          <span className={`font-mono text-sm ${accent}`}>{no}</span>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-1 text-sm text-fog">{note}</p>
          </div>
        </div>
        <span className={`hidden sm:block h-px flex-1 ${accent} opacity-30`} />
        <Diamond className={`mb-2 h-2.5 w-2.5 ${accent}`} />
      </div>
    </Reveal>
  );
}

/* ---------------------------------- Gauge ---------------------------------- */
function polar(v: number, r: number): [number, number] {
  const rad = Math.PI - (v / 10) * Math.PI;
  return [60 + r * Math.cos(rad), 62 - r * Math.sin(rad)];
}

function arcPath(v0: number, v1: number, r: number): string {
  const [x0, y0] = polar(v0, r);
  const [x1, y1] = polar(v1, r);
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

export function Gauge({ value }: { value: number }) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const angle = -90 + value * 18;
  return (
    <div ref={ref} className="flex items-center gap-4">
      <svg width="120" height="68" viewBox="0 0 120 68" aria-hidden="true">
        <path d={arcPath(0, 4, 46)} stroke="var(--color-mint)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d={arcPath(4.3, 7, 46)} stroke="var(--color-amber)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d={arcPath(7.3, 10, 46)} stroke="var(--color-signal)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <line
          className={`needle ${inView ? "is-in" : ""}`}
          style={{ "--needle-angle": `${angle}deg` } as CSSProperties}
          x1="60"
          y1="62"
          x2="60"
          y2="22"
          stroke="var(--color-paper)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="62" r="4" fill="var(--color-paper)" />
      </svg>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
          Termômetro de tensão
        </p>
        <p className="font-display text-2xl font-bold leading-none text-signal">
          {value.toFixed(1).replace(".", ",")}
          <span className="text-sm font-normal text-fog">/10</span>
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
          elevado
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------- Ticker --------------------------------- */
export interface TickerItem {
  label: string;
  href?: string;
}

export function Ticker({ items: rawItems }: { items?: TickerItem[] }) {
  const items: TickerItem[] = rawItems ?? TICKER.map((t) => ({ label: t }));
  const doubled = [...items, ...items];
  return (
    <div className="ticker sticky top-0 z-50 border-b border-line bg-ink-2/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center">
        <div className="flex shrink-0 items-center gap-2 border-r border-line px-4 py-2.5">
          <span className="pulse-dot" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-signal">
            Agora
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden py-2.5">
          <div className="ticker-track items-center">
            {doubled.map((t, i) => (
              <span
                key={i}
                aria-hidden={i >= items.length}
                className="flex items-center whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-paper/85"
              >
                {t.href ? (
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={i >= items.length ? -1 : 0}
                    className="px-5 transition-colors hover:text-amber"
                  >
                    {t.label}
                  </a>
                ) : (
                  <span className="px-5">{t.label}</span>
                )}
                <Diamond className="h-1.5 w-1.5 text-amber" />
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink-2 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink-2 to-transparent" />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Masthead -------------------------------- */
export type LiveMode = "loading" | "live" | "fallback";

export function Masthead({
  mode,
  sourcesOnline,
  sourcesTotal,
}: {
  mode: LiveMode;
  sourcesOnline: number;
  sourcesTotal: number;
}) {
  const now = useNow(1000);
  const title = useScramble("PULSO");
  const edition = Math.floor(Date.now() / 86400000).toLocaleString("pt-BR");
  const dateStr = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const timeStr = now.toLocaleTimeString("pt-BR", {
    hour12: false,
    timeZone: "America/Sao_Paulo",
  });
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <header className="relative border-b-4 border-double border-line">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
            <span>
              Edição nº <span className="text-paper">{edition}</span>
            </span>
            <span className="hidden sm:inline">{cap(dateStr)}</span>
            <span className="text-amber tabular-nums">
              Brasília · {timeStr}
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col justify-between gap-6 pt-6 lg:flex-row lg:items-end">
          <Reveal delay={100}>
            <div>
              <h1
                className="font-display text-[clamp(3.6rem,12vw,8.5rem)] font-black leading-[0.9] tracking-tight text-paper"
                aria-label="PULSO"
              >
                {title}
                <span className="caret ml-2 inline-block h-[0.72em] w-[0.09em] translate-y-[-0.06em] bg-signal" />
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
                O que o mundo está comentando <em className="font-display italic text-paper">agora</em> —
                as histórias que movem o planeta, compiladas de fontes públicas
                em tempo de leitura.
              </p>
            </div>
          </Reveal>

          <Reveal delay={220} className="lg:pb-3">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Gauge value={8.2} />
              <div className="hidden h-12 w-px bg-line sm:block" />
              <div className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-fog">
                <p>
                  Leitura ·{" "}
                  <span className="text-paper">RSS público, sem API</span>
                </p>
                <p>
                  Fontes ·{" "}
                  <span className="text-paper">
                    {mode === "live"
                      ? `${sourcesOnline}/${sourcesTotal} online`
                      : `${sourcesTotal} veículos`}
                  </span>
                </p>
                <p className="flex items-center gap-2 pt-1">
                  <span className="pulse-dot" />
                  {mode === "live" && (
                    <span className="text-mint">ao vivo · atualização 5 min</span>
                  )}
                  {mode === "loading" && (
                    <span className="text-amber">conectando às fontes…</span>
                  )}
                  {mode === "fallback" && (
                    <span className="text-signal">offline · snapshot editorial</span>
                  )}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- Footer --------------------------------- */
export function Footer({
  mode,
  feedsOnline,
}: {
  mode: LiveMode;
  feedsOnline: string[];
}) {
  const prm = usePrefersReducedMotion();
  const now = useNow(30000);
  return (
    <footer className="border-t border-line bg-ink-2/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-md">
            <p className="font-display text-3xl font-black tracking-tight">
              PULSO<span className="text-signal">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fog">
              Agregador que lê os feeds RSS públicos dos veículos direto no seu
              navegador — sem API, sem chave, sem servidor próprio. Cifras e
              cenários mudam rápido; confira sempre os originais.
            </p>
            {mode === "fallback" ? (
              <div className="mt-4 flex items-start gap-3 border-l-2 border-amber/70 bg-amber/5 px-4 py-3">
                <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-amber" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M8 5v3.5l2.3 1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <p className="text-xs leading-relaxed text-fog">
                  <span className="font-mono uppercase tracking-[0.14em] text-amber">
                    Snapshot · {COMPILED_AT}
                  </span>
                  <br />
                  Não foi possível conectar aos feeds agora (rede ou bloqueio
                  CORS). Exibindo a edição compilada na data acima — tente
                  recarregar a página.
                </p>
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-3 border-l-2 border-mint/70 bg-mint/5 px-4 py-3">
                <span className="pulse-dot mt-1.5" />
                <p className="text-xs leading-relaxed text-fog">
                  <span className="font-mono uppercase tracking-[0.14em] text-mint">
                    Conectado via RSS
                  </span>
                  <br />
                  {feedsOnline.length > 0
                    ? `Online agora: ${feedsOnline.join(", ")}.`
                    : "Sintonizando veículos…"}{" "}
                  Atualização automática a cada 5 minutos.
                </p>
              </div>
            )}
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">
              Fontes desta edição
            </p>
            <ul className="mt-4 flex max-w-md flex-wrap gap-2">
              {SOURCES.map((s) => (
                <li
                  key={s}
                  className="border border-line-soft px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fog transition-colors hover:border-amber/50 hover:text-paper"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog/70">
            © {now.getFullYear()} Pulso — o mundo em manchetes
          </p>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: prm ? "auto" : "smooth" })
            }
            className="group flex items-center gap-2 border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:border-amber hover:text-amber"
          >
            Voltar ao topo
            <ArrowNE className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
