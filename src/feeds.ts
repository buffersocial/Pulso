import type { CategoryId } from "./data";

/* ------------------------------ Feed definitions ---------------------------- */
export interface FeedDef {
  id: string;
  name: string;
  url: string;
  lang: "pt" | "en";
}

export const FEEDS: FeedDef[] = [
  { id: "bbc-br", name: "BBC News Brasil", url: "https://feeds.bbci.co.uk/portuguese/rss.xml", lang: "pt" },
  { id: "g1", name: "g1 · Mundo", url: "https://g1.globo.com/rss/g1/mundo/", lang: "pt" },
  { id: "folha", name: "Folha · Mundo", url: "https://feeds.folha.uol.com.br/mundo/rss091.xml", lang: "pt" },
  { id: "uol", name: "UOL Notícias", url: "https://rss.uol.com.br/feed/noticias.xml", lang: "pt" },
  { id: "bbc", name: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", lang: "en" },
  { id: "guardian", name: "The Guardian · World", url: "https://www.theguardian.com/world/rss", lang: "en" },
  { id: "dw", name: "DW · World", url: "https://rss.dw.com/rdf/rss-en-world", lang: "en" },
  { id: "npr", name: "NPR · World", url: "https://feeds.npr.org/1004/rss.xml", lang: "en" },
  { id: "aljazeera", name: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", lang: "en" },
  { id: "tc-ai", name: "TechCrunch · AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", lang: "en" },
];

export const FEED_BADGE: Record<string, string> = {
  "bbc-br": "bg-signal/15 text-signal border-signal/40",
  g1: "bg-amber/15 text-amber border-amber/40",
  folha: "bg-mint/15 text-mint border-mint/40",
  uol: "bg-sky/15 text-sky border-sky/40",
  bbc: "bg-lilac/15 text-lilac border-lilac/40",
  guardian: "bg-sky/15 text-sky border-sky/40",
  dw: "bg-mint/15 text-mint border-mint/40",
  npr: "bg-signal/15 text-signal border-signal/40",
  aljazeera: "bg-amber/15 text-amber border-amber/40",
  "tc-ai": "bg-lilac/15 text-lilac border-lilac/40",
};

/* ---------------------------------- Types ----------------------------------- */
export interface Article {
  id: string;
  title: string;
  link: string;
  date: Date | null;
  desc: string;
  feedId: string;
  feedName: string;
  category: CategoryId;
}

export interface FeedStatus {
  def: FeedDef;
  state: "loading" | "ok" | "fail";
  count: number;
}

/* ---------------------------- Proxy cascade fetch ---------------------------- */
const PROXIES: ((u: string) => string)[] = [
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
  (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  (u) => u,
];

async function fetchWithTimeout(url: string, ms: number): Promise<string> {
  const ctl = new AbortController();
  const timer = window.setTimeout(() => ctl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    if (!text || text.length < 40) throw new Error("resposta vazia");
    return text;
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchFeedText(feedUrl: string): Promise<string> {
  let lastErr: unknown = null;
  for (const proxy of PROXIES) {
    try {
      return await fetchWithTimeout(proxy(feedUrl), 12000);
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("falha em todos os proxies");
}

/* --------------------------------- Parsing ----------------------------------- */
function stripHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
}

interface RawItem {
  title: string;
  link: string;
  date: Date | null;
  desc: string;
}

export function parseFeedXml(xml: string): RawItem[] {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  if (doc.querySelector("parsererror")) throw new Error("XML inválido");
  const items = Array.from(doc.querySelectorAll("item")).slice(0, 14);
  return items
    .map((el) => {
      const title = (el.querySelector("title")?.textContent || "").trim();
      const linkEl = el.querySelector("link");
      const link =
        (linkEl?.textContent || "").trim() ||
        linkEl?.getAttribute("href") ||
        "";
      const rawDate =
        el.querySelector("pubDate")?.textContent ||
        el.querySelector("date")?.textContent || // dc:date (RDF)
        el.querySelector("updated")?.textContent ||
        "";
      const date = rawDate ? new Date(rawDate.trim()) : null;
      const desc = stripHtml(
        el.querySelector("description")?.textContent ||
          el.querySelector("summary")?.textContent ||
          "",
      ).slice(0, 220);
      return { title, link, date: date && !Number.isNaN(date.getTime()) ? date : null, desc };
    })
    .filter((i) => i.title.length > 10 && i.link.startsWith("http"));
}

/* ------------------------------ Categorization ------------------------------- */
const KEYWORDS: Record<CategoryId, string[]> = {
  geopolitica: [
    "guerra", "conflito", "ataque", "attack", "bombarde", "strike", "míssil", "missile",
    "drone", "otan", "nato", "ucrânia", "ukraine", "rússia", "russia", "irã", "iran",
    "israel", "gaza", "hamas", "hezbollah", "houthi", "iêmen", "yemen", "coreia do norte",
    "north korea", "taiwan", "trump", "putin", "netanyahu", "ceasefire", "trégua",
    "sanção", "sanction", "eleição", "election", "diplomac", "invas", "nuclear",
    "militar", "tropas", "troops", "kremlin", "pentágono", "pentagon", "onu", "un security",
  ],
  economia: [
    "dólar", "dollar", "bolsa", "ibovespa", "mercado", "market", "petróleo", "oil",
    "brent", "inflação", "inflation", "juros", "interest rate", "fed ", "federal reserve",
    "banco central", "central bank", "pib", "gdp", "tarifa", "tariff", "cripto", "bitcoin",
    "tesouro", "treasury", "commodit", "opep", "opec", "economia", "econom", "evergrande",
    "ação", "stock", "investidor", "investor", "câmbio", "moeda", "currency",
  ],
  tecnologia: [
    "inteligência artificial", "artificial intelligence", " ia ", " ai ", "openai",
    "chatgpt", "gemini", "llm", "modelo de linguagem", "nvidia", "chip", "startup",
    "tech", "ciber", "hack", "meta ", "google", "apple", "microsoft", "agente", "agent",
    "robô", "robot", "quantum", "satélite", "satellite", "spacex", "nasa", "software",
    "dados", "data center", "redes sociais", "social media",
  ],
  clima: [
    "clima", "climate", "calor", "heatwave", "heat wave", "onda de calor", "enchente",
    "flood", "furacão", "hurricane", "ciclone", "cyclone", "tempestade", "storm",
    "incêndio", "wildfire", "seca", "drought", "terremoto", "earthquake", "tsunami",
    "chuva", "rain", "deslizamento", "landslide", "carbono", "carbon", "emissõe",
    "desmatamento", "amazônia", "amazon rainforest", "cop3", "aquecimento", "warming",
    "tornado", "nevasca", "blizzard",
  ],
};

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function categorize(title: string, desc: string): CategoryId {
  const text = ` ${normalize(title)} ${normalize(desc)} `;
  let best: CategoryId = "geopolitica";
  let bestScore = -1;
  (Object.keys(KEYWORDS) as CategoryId[]).forEach((cat) => {
    const score = KEYWORDS[cat].reduce(
      (acc, kw) => acc + (text.includes(normalize(kw)) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      bestScore = score;
      best = cat;
    }
  });
  return best;
}

/* ------------------------------- Lead scoring -------------------------------- */
const HOT_WORDS = [
  "guerra", "ataque", "attack", "mort", "kill", "crise", "crisis", "míssil",
  "missile", "drone", "petróleo", "oil", "brent", "trégua", "ceasefire", "escal",
  "sanç", "sanction", "nuclear", "invas", "bombar", "strike", "iran", "irã",
  "israel", "gaza", "ucrain", "ukraine", "russ", "recorde", "record",
];

export function leadScore(a: Article): number {
  const text = ` ${normalize(a.title)} ${normalize(a.desc)} `;
  const hits = HOT_WORDS.reduce((acc, w) => acc + (text.includes(normalize(w)) ? 1 : 0), 0);
  const ageH = a.date ? Math.max(0, (Date.now() - a.date.getTime()) / 3600000) : 48;
  const catBonus = a.category === "geopolitica" ? 2.5 : a.category === "economia" ? 1.2 : 0;
  return hits * 3 + catBonus - ageH * 0.06;
}

/* -------------------------------- Fetch all ---------------------------------- */
export async function loadFeed(def: FeedDef): Promise<Article[]> {
  const xml = await fetchFeedText(def.url);
  return parseFeedXml(xml).map((raw, i) => ({
    id: `${def.id}-${i}-${raw.link}`,
    title: raw.title,
    link: raw.link,
    date: raw.date,
    desc: raw.desc,
    feedId: def.id,
    feedName: def.name,
    category: categorize(raw.title, raw.desc),
  }));
}

export function mergeArticles(all: Article[][]): Article[] {
  const byTitle = new Map<string, Article>();
  for (const arts of all) {
    for (const a of arts) {
      const key = normalize(a.title).replace(/[^a-z0-9]+/g, "").slice(0, 70);
      const existing = byTitle.get(key);
      if (!existing) {
        byTitle.set(key, a);
      } else if (a.date && existing.date && a.date > existing.date) {
        byTitle.set(key, { ...a, feedName: `${a.feedName} · ${existing.feedName.split(" · ")[0]}` });
      }
    }
  }
  return Array.from(byTitle.values()).sort((a, b) => {
    const ta = a.date?.getTime() ?? 0;
    const tb = b.date?.getTime() ?? 0;
    return tb - ta;
  });
}

/* -------------------------------- Formatting --------------------------------- */
export function timeAgoPt(date: Date | null): string {
  if (!date) return "sem horário";
  const diff = Date.now() - date.getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "agora";
  if (min < 60) return `há ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `há ${h} h`;
  const d = Math.floor(h / 24);
  if (d < 7) return `há ${d} d`;
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

export function truncate(s: string, n: number): string {
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s;
}

export function googleNewsUrl(title: string): string {
  return `https://news.google.com/search?q=${encodeURIComponent(title)}`;
}
