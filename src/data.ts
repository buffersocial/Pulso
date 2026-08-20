export const COMPILED_AT = "19 ago 2026";

export type CategoryId = "geopolitica" | "economia" | "tecnologia" | "clima";

export interface CategoryMeta {
  id: CategoryId;
  no: string;
  title: string;
  note: string;
  accent: string; // text-*
  chipBg: string; // bg-*/10
  chipBorder: string; // border-*/40
  bar: string; // bg-*
  cssVar: string; // var(--color-*)
}

export interface Story {
  id: string;
  category: CategoryId;
  tag: string;
  title: string;
  summary: string;
  source: string;
  time: string;
  impact: number; // 1–5
  wide?: boolean;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "geopolitica",
    no: "01",
    title: "Geopolítica & Conflitos",
    note: "Guerras, negociações e tensão entre potências",
    accent: "text-signal",
    chipBg: "bg-signal/10",
    chipBorder: "border-signal/40",
    bar: "bg-signal",
    cssVar: "var(--color-signal)",
  },
  {
    id: "economia",
    no: "02",
    title: "Economia & Mercados",
    note: "Petróleo, câmbio, juros e o bolso do planeta",
    accent: "text-amber",
    chipBg: "bg-amber/10",
    chipBorder: "border-amber/40",
    bar: "bg-amber",
    cssVar: "var(--color-amber)",
  },
  {
    id: "tecnologia",
    no: "03",
    title: "Tecnologia & IA",
    note: "A corrida dos modelos, agentes e cibersegurança",
    accent: "text-lilac",
    chipBg: "bg-lilac/10",
    chipBorder: "border-lilac/40",
    bar: "bg-lilac",
    cssVar: "var(--color-lilac)",
  },
  {
    id: "clima",
    no: "04",
    title: "Clima & Extremos",
    note: "O planeta respondendo em tempo real",
    accent: "text-mint",
    chipBg: "bg-mint/10",
    chipBorder: "border-mint/40",
    bar: "bg-mint",
    cssVar: "var(--color-mint)",
  },
];

export const STORIES: Story[] = [
  {
    id: "ucrania-drones",
    category: "geopolitica",
    tag: "Rússia–Ucrânia",
    title:
      "Ucrânia lança mais de 600 drones contra Moscou na maior ofensiva aérea da guerra",
    summary:
      "Enquanto Kiev contabiliza pelo menos 13 mortos e cerca de 90 feridos em 24 horas de bombardeios russos, a Ucrânia respondeu com a maior onda de drones já registrada contra a capital russa — num momento em que o país alerta para a escassez de defesas aéreas.",
    source: "ABC · BBC · Euronews",
    time: "há poucas horas",
    impact: 5,
    wide: true,
  },
  {
    id: "gaza-acordo",
    category: "geopolitica",
    tag: "Oriente Médio",
    title:
      "Netanyahu insere “cláusula envenenada” em acordo de Gaza enquanto Kushner negocia com o Hamas",
    summary:
      "O premiê israelês adicionou condições que diplomatas chamam de “poison pill” ao texto do acordo, no mesmo dia em que o enviado dos EUA se reuniu com o Hamas. O Exército de Israel anunciou que investigará a morte da menina Hind Rajab e de socorristas em Gaza.",
    source: "AP · Folha / AFP",
    time: "hoje",
    impact: 4,
  },
  {
    id: "coreia-missil",
    category: "geopolitica",
    tag: "Ásia-Pacífico",
    title: "Coreia do Norte dispara míssil em direção ao mar, diz Japão",
    summary:
      "Tóquio detectou o lançamento de um projétil aparentemente balístico. O teste acontece com as atenções globais voltadas ao Oriente Médio — e reacende o debate sobre a dissuasão na península coreana.",
    source: "NPR",
    time: "hoje",
    impact: 3,
  },
  {
    id: "petroleo-100",
    category: "economia",
    tag: "Energia",
    title:
      "Petróleo acima de US$ 100: guerra no Irã e Estreito de Ormuz sacodem a economia global",
    summary:
      "O Brent rompeu os três dígitos com a escalada militar em torno de Ormuz, rota por onde passa cerca de um quinto do petróleo mundial. Cada anúncio de trégua derruba o barril; cada novo ataque devolve o prêmio de risco — e a inflação global dança junto.",
    source: "B3 · Folha · Exame",
    time: "em desenvolvimento",
    impact: 5,
    wide: true,
  },
  {
    id: "brasil-mercados",
    category: "economia",
    tag: "Brasil",
    title:
      "Dólar recua a R$ 5,18 e Ibovespa avança quase 2% com alívio no petróleo",
    summary:
      "O movimento do Tesouro dos EUA e a queda da commodity melhoraram o apetite por risco. No radar doméstico: perdas de R$ 37 bilhões com bets “anulam” o ganho da isenção do IR, e analistas veem uma “tempestade perfeita” de eleições e IA na bolsa.",
    source: "Bloomberg Línea · Estadão · UOL · CNN Brasil",
    time: "hoje",
    impact: 4,
  },
  {
    id: "evergrande",
    category: "economia",
    tag: "China",
    title: "Fundador da Evergrande é condenado à prisão perpétua na China",
    summary:
      "O colapso da gigante imobiliária — um dos maiores defaults da história — ganha seu capítulo judicial mais duro. O caso simboliza a crise do setor que ainda assombra a segunda maior economia do mundo e pesa sobre o crescimento global.",
    source: "BBC · NPR",
    time: "esta semana",
    impact: 3,
  },
  {
    id: "openai-hack",
    category: "tecnologia",
    tag: "Cibersegurança",
    title: "OpenAI freia treinamento de modelos após invasão à Hugging Face",
    summary:
      "A Reuters revela que a empresa desacelerou o treinamento para reforçar a segurança após o ataque à plataforma que hospeda boa parte dos modelos abertos do mundo. O incidente coloca a cadeia de suprimentos da IA no centro do debate sobre risco sistêmico.",
    source: "Reuters",
    time: "18 ago 2026",
    impact: 4,
    wide: true,
  },
  {
    id: "nvidia-rubin",
    category: "tecnologia",
    tag: "Chips & Agentes",
    title: "NVIDIA Rubin e a corrida dos agentes: o novo tabuleiro da IA",
    summary:
      "A nova plataforma foi apresentada como a mais ambiciosa da empresa para treinar e implantar agentes de IA. Na mesma toada, o Google lançou três modelos Gemini desenhados para agentes “em escala” — a disputa migrou do modelo para o ecossistema.",
    source: "Google · The Information",
    time: "2026",
    impact: 3,
  },
  {
    id: "ia-tempestade",
    category: "tecnologia",
    tag: "Análise",
    title: "IA, eleições e bolsa: a “tempestade perfeita” de 2026",
    summary:
      "Ciclos eleitorais, apostas trilionárias em infraestrutura de IA e juros em xeque formam a combinação que está produzindo volatilidade histórica nos mercados — e perguntas incômodas sobre emprego, energia e concentração de poder computacional.",
    source: "CNN Brasil · InfoWorld",
    time: "análise da semana",
    impact: 3,
  },
  {
    id: "coreia-chuva",
    category: "clima",
    tag: "Ásia",
    title:
      "Quase 1 metro de chuva em um dia: cidade da Coreia do Sul soterrada por deslizamento mortal",
    summary:
      "Volumes próximos de 1.000 mm em 24 horas inundaram a cidade sul-coreana e provocaram um deslizamento com vítimas fatais. Meteorologistas apontam atmosferas mais quentes — e mais úmidas — como combustível para extremos de precipitação como este.",
    source: "The Guardian",
    time: "17 ago 2026",
    impact: 4,
    wide: true,
  },
  {
    id: "europa-agricultores",
    category: "clima",
    tag: "Europa",
    title: "Agricultores europeus enfrentam “crise sem precedentes”",
    summary:
      "Sequências de secas, ondas de calor e chuvas fora de época comprimem safras e margens no continente. O alerta é também para o consumidor: choques climáticos na produção de alimentos viraram variável de inflação e de política.",
    source: "The Guardian",
    time: "esta semana",
    impact: 3,
  },
  {
    id: "eua-calor",
    category: "clima",
    tag: "América do Norte",
    title: "EUA: 72 milhões sob alerta de calor após enchentes recordes",
    summary:
      "O sudeste americano vive calor escaldante um dia depois de inundações severas; tornados e alagamentos atingiram o Meio-Oeste. A sequência de extremos opostos em intervalo de horas virou o retrato do novo normal climático.",
    source: "Fox Weather · AP",
    time: "hoje",
    impact: 3,
  },
];

export const LEAD = {
  kicker: "Manchete · Oriente Médio",
  lines: ["Guerra no Irã:", "o conflito que virou", "termostato do mundo"],
  standfirst:
    "Do ataque coordenado de EUA e Israel em 28 de fevereiro à escalada no Estreito de Ormuz, o confronto deixou de ser uma crise regional: com o petróleo acima de US$ 100, cada anúncio de trégua — ou de novo bombardeio — redefine inflação, juros e crescimento em todos os continentes.",
  whyItMatters: [
    "Energia é insumo de tudo: combustível, frete e comida — o choque do petróleo chega como inflação em todos os países.",
    "Bancos centrais ficam divididos entre sustentar o crescimento e conter preços — crédito mais caro por mais tempo.",
    "Um bloqueio em Ormuz afetaria cerca de um quinto do petróleo e do GNL comercializados no mundo.",
    "O Brasil exporta petróleo, mas importa diesel: câmbio e frete pesam direto no custo de vida.",
  ],
  keyFacts: [
    {
      date: "28 FEV",
      text: "EUA e Israel lançam ataque coordenado a instalações no Irã, abrindo o conflito em larga escala.",
    },
    {
      date: "ORMUZ",
      text: "Estreito vital para ~20% do petróleo mundial vira o epicentro da escalada militar e diplomática.",
    },
    {
      date: "US$ 100+",
      text: "Brent rompe os três dígitos; tréguas derrubam o barril, novos ataques devolvem o prêmio de risco.",
    },
    {
      date: "HOJE",
      text: "Negociações de cessar-fogo se alternam com novos bombardeios — o mundo negocia a cada hora.",
    },
  ],
  impact: 9,
  tags: ["#Irã", "#Petróleo", "#EUA", "#Israel", "#Hormuz", "#Inflação"],
  source: "Síntese: Reuters · BBC · Folha · g1 · Wikipedia (eventos atuais)",
};

export const STATS = [
  {
    value: 100,
    prefix: "US$ ",
    suffix: "+",
    label: "barril Brent após a escalada em Ormuz",
    source: "B3 · Folha",
  },
  {
    value: 600,
    prefix: "",
    suffix: "+",
    label: "drones lançados pela Ucrânia contra Moscou",
    source: "ABC News",
  },
  {
    value: 72,
    prefix: "",
    suffix: " mi",
    label: "de pessoas sob alerta de calor nos EUA",
    source: "Fox Weather",
  },
  {
    value: 900,
    prefix: "≈",
    suffix: " mm",
    label: "de chuva em 24 h na Coreia do Sul",
    source: "The Guardian",
  },
  {
    value: 13,
    prefix: "",
    suffix: "",
    label: "mortos em Kiev em 24 h de ataques",
    source: "BBC · Euronews",
  },
];

export const RADAR = [
  {
    topic: "Cessar-fogo no Irã",
    text: "Qualquer sinal de Washington ou Teerã pode mover o petróleo — e as bolsas — em minutos.",
    when: "a qualquer momento",
    heat: 5,
  },
  {
    topic: "OPEP+ e oferta",
    text: "A próxima reunião define se a produção extra compensa o prêmio de risco geopolítico.",
    when: "próximas semanas",
    heat: 4,
  },
  {
    topic: "Acordo de Gaza",
    text: "Após a “cláusula envenenada”, mediadores correm para um texto que sobreviva aos dois lados.",
    when: "dias decisivos",
    heat: 4,
  },
  {
    topic: "Fed e os juros",
    text: "A inflação energética complica o caminho dos cortes — cada dado de preço agora vale ouro.",
    when: "próxima reunião",
    heat: 3,
  },
  {
    topic: "Eleições no Brasil",
    text: "Campanha esquenta e mercados precificam cenários; outubro promete volatilidade própria.",
    when: "rumo a outubro",
    heat: 3,
  },
  {
    topic: "IA sob escrutínio",
    text: "Após o ataque à Hugging Face, segurança da cadeia de IA vira pauta de conselho e de governo.",
    when: "em curso",
    heat: 3,
  },
];

export const TICKER = [
  "IRÃ · Brent supera US$ 100 com escalada no Estreito de Ormuz",
  "UCRÂNIA · 600+ drones contra Moscou; Kiev tem 13 mortos em 24 h",
  "GAZA · “Cláusula envenenada” trava acordo; Kushner se reúne com Hamas",
  "MERCADOS · Dólar a R$ 5,18; Ibovespa avança quase 2% com alívio no petróleo",
  "IA · OpenAI desacelera treinamento após invasão à Hugging Face",
  "CLIMA · Coreia do Sul registra quase 1 m de chuva em 24 horas",
  "CHINA · Fundador da Evergrande condenado à prisão perpétua",
  "COREIA DO NORTE · Míssil lançado em direção ao mar, afirma Japão",
  "EUA · 72 milhões sob alerta de calor após enchentes recordes",
];

export const SOURCES = [
  "Reuters",
  "BBC",
  "Associated Press",
  "Folha de S.Paulo",
  "g1",
  "CNN Brasil",
  "The Guardian",
  "Bloomberg Línea",
  "NPR",
  "ABC News",
  "Euronews",
  "Wikipedia · Current events",
];
