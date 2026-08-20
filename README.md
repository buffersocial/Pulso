# PULSO · O mundo em manchetes hoje

Briefing global **ao vivo**, em português, que responde à pergunta:
*o que está sendo mais comentado hoje de importância para o mundo?*

O app lê os **feeds RSS públicos** dos grandes veículos diretamente no navegador —
**sem API, sem chave, sem backend** — monta a capa do dia sozinho e se
recarrega automaticamente.

![PULSO](https://img.shields.io/badge/stack-React_18_·_TypeScript_·_Vite_·_Tailwind_4-amber)
![Fontes](https://img.shields.io/badge/fontes-10_RSS_públicos-mint)
![Licença](https://img.shields.io/badge/licença-MIT-signal)

---

## ✨ O que ele faz

- **Agregador 100% client-side**: lê 10 feeds RSS públicos (BBC News Brasil,
  g1 Mundo, Folha Mundo, UOL, BBC World, The Guardian, DW, NPR, Al Jazeera e
  TechCrunch AI) via proxies CORS públicos, com timeout e tolerância a falhas
  por veículo.
- **Manchete calculada ao vivo**: um score combina palavras quentes
  (*guerra, ataque, petróleo, mísseis…*), editoria e idade da notícia para
  escolher a capa — a cada carregamento, a manchete mais quente vence.
- **Categorização automática PT/EN** por palavras-chave nas 4 editorias:
  geopolítica & conflitos, economia & mercados, tecnologia & IA, clima & extremos.
- **Deduplicação**: a mesma pauta em dois veículos vira um único card.
- **Tudo linka para a matéria original** — ticker, manchete, cards e a lista
  "últimas agora".
- **Barra de sintonia** com status por fonte (online/fora do ar/conectando) e
  contagem de manchetes.
- **Auto-refresh a cada 5 minutos** + botão de atualização manual.
- **Modo offline**: se rede/proxies falharem por completo, cai num snapshot
  editorial compilado (em `src/data.ts`) com aviso claro — os cards passam a
  linkar para a busca da pauta no Google Notícias.
- Interface editorial em pt-BR: ticker "Agora", relógio de Brasília ao vivo,
  termômetro de tensão, números do dia, radar de pautas e respeito a
  `prefers-reduced-motion`.

## 🛠 Stack

| Camada | Tecnologia |
|---|---|
| UI | React 18 + TypeScript |
| Build | Vite 6 |
| Estilos | Tailwind CSS v4 (`@theme` tokens) |
| Tipografia | Fraunces (display) · Spline Sans / Spline Sans Mono |
| Dados | RSS público via proxies CORS (allorigins → codetabs → corsproxy → direto) |

## 🚀 Rodando localmente

```bash
git clone https://github.com/SEU-USUARIO/pulso.git
cd pulso
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/ estático
npm run typecheck  # verificação de tipos
```

## 📡 Personalizando as fontes

Todos os feeds vivem num único array em **`src/feeds.ts`**:

```ts
export const FEEDS: FeedSource[] = [
  { name: "BBC News Brasil", url: "https://feeds.bbci.co.uk/portuguese/rss.xml", region: "🇧🇷" },
  // adicione qualquer RSS/Atom/RDF aqui:
  { name: "Reuters Brasil", url: "https://...", region: "🇧🇷" },
];
```

- Aceita **RSS 2.0, Atom e RDF**.
- A categorização automática usa dicionários de palavras-chave (PT/EN) nas
  constantes `PT_KEYWORDS` / `EN_KEYWORDS` do mesmo arquivo.
- O snapshot offline (manchetes, números, radar) fica em **`src/data.ts`**.

## 🌐 Deploy (site estático)

O build gera um site 100% estático — funciona em qualquer hospedagem:

### GitHub Pages (sem tocar no `vite.config`)

1. Crie o repositório e publique o código (`git push`).
2. Ative **Settings → Pages → Source: GitHub Actions**.
3. Adicione o workflow `.github/workflows/deploy.yml` (ver abaixo) — ele roda
   `npm run build -- --base=./`, o que torna os caminhos relativos e
   compatíveis com `https://usuario.github.io/pulso/`.

```yaml
name: Deploy
on:
  push: { branches: [main] }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build -- --base=./
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: ${{ steps.deploy.outputs.page_url }} }
    steps:
      - id: deploy
        uses: actions/deploy-pages@v4
```

Alternativas: **Vercel**, **Netlify** e **Cloudflare Pages** — aponte para o
repositório, comando `npm run build`, pasta `dist`. Nessas não é preciso
`--base`.

## ⚠️ Limitações honestas

- Proxies CORS públicos são **instáveis por natureza** (rate limit, quedas).
  O app degrada graciosamente: fonte a fonte, até o snapshot offline.
- Para produção séria, o ideal é um micro-proxy próprio de ~10 linhas
  (Cloudflare Worker, Vercel Function) ou trocar por **GDELT** (gratuito e
  CORS liberado) — a UI permanece a mesma.
- O snapshot em `src/data.ts` é datado; ao publicar, considere atualizá-lo
  para a data do seu último deploy.

## 📁 Estrutura

```
src/
├── feeds.ts            # fontes RSS, proxies, parsing, categorização
├── data.ts             # snapshot offline (manchetes, números, radar)
├── hooks.ts            # reveal, count-up, scramble, relógio, reduced-motion
├── components/
│   ├── chrome.tsx      # ticker, masthead, gauge, footer, status das fontes
│   └── sections.tsx    # manchete ao vivo, grade, últimas agora, snapshot
└── App.tsx             # orquestração: busca paralela, refresh, fallback
```

## 📄 Licença

MIT — o código é livre. As manchetes pertencem aos respectivos veículos e são
exibidas apenas como títulos com link para as fontes originais.
