// lib/seo/sadc-countries.ts
// Data for the /[locale]/sadc/[country] programmatic pages.
//
// Each country drives one generated page. Pricing in USD is intentional —
// most SADC markets quote IPTV in dollars (EcoCash USD, M-Pesa USD top-ups)
// even when ZAR or local currency is available, so the USD line is the
// least-friction headline. Local-currency parity prices are noted in copy.

export type SadcCountry = {
  slug: string;
  name: string;
  flag: string;
  /** ISO-3166 alpha-2 used for geo and schema. */
  iso2: string;
  /** Phone country code (no `+`) — used for WhatsApp wa.me link. */
  phoneCc: string;
  /** Local capital + 2-3 biggest cities, in order of population. */
  cities: string[];
  /** Local broadcasters worth promoting in the channel list. */
  localChannels: string[];
  /** Locally available ISPs. */
  isps: string[];
  /** Accepted local payment methods. */
  payments: string[];
  /** Headline currency for hero pricing block. */
  currency: { code: string; symbol: string; usdParityNote?: string };
  /** Pricing tiers in headline currency. */
  pricing: { months: number; price: string; tag?: string }[];
  /** Hero H1 and one-line intro. */
  hero: { h1: string; lead: string };
  /** SEO meta. */
  meta: { title: string; description: string };
  /** Local DStv-Africa pricing reference, used in the comparison block. */
  dstvNote: string;
  dstvComparisonUrl?: string;
  /** Env var key for the country-specific WhatsApp number. */
  whatsappEnvKey: string;
};

export const SADC_COUNTRIES: SadcCountry[] = [
  {
    slug: "zimbabwe",
    name: "Zimbabwe",
    flag: "🇿🇼",
    iso2: "ZW",
    phoneCc: "263",
    cities: [
      "Harare",
      "Bulawayo",
      "Chitungwiza",
      "Mutare",
      "Gweru",
      "Kwekwe",
      "Kadoma",
      "Masvingo",
      "Victoria Falls",
    ],
    localChannels: [
      "ZBC TV",
      "ZBC News",
      "ZTV",
      "Star FM TV",
      "ZiFM Stereo TV",
      "3KTV",
      "NRTV",
    ],
    isps: ["Liquid Home", "ZOL Fibroniks", "TelOne", "Utande", "Econet 4G/5G", "NetOne"],
    payments: [
      "EcoCash",
      "OneMoney",
      "ZIPIT",
      "Innbucks",
      "Mukuru",
      "USD cash",
      "Visa",
      "Mastercard",
      "PayPal",
      "Bitcoin",
    ],
    currency: { code: "USD", symbol: "US$", usdParityNote: "ZWG accepted at bond rate" },
    pricing: [
      { months: 1, price: "US$11" },
      { months: 3, price: "US$25", tag: "Most popular" },
      { months: 6, price: "US$39" },
      { months: 12, price: "US$66", tag: "Best value" },
    ],
    hero: {
      h1: "Best IPTV Zimbabwe 2026 — DStv-style channels and SuperSport in 4K",
      lead: "Pay in USD, EcoCash, OneMoney, ZIPIT or Innbucks. SuperSport-style, DStv Africa-style, ZBC TV and international folders in 4K — line-up to confirm on WhatsApp — without a decoder, dish or 24-month contract. Activated on WhatsApp.",
    },
    meta: {
      title: "IPTV Zimbabwe 2026 — DStv Alternative, SuperSport in 4K",
      description: "IPTV in Zimbabwe — DStv-style, SuperSport and ZBC TV folders in 4K. Pay in USD or EcoCash. From US$11/mo, no decoder, no contract.",
    },
    dstvNote: "DStv Premium Africa runs US$96/mo in Zimbabwe — Mzansi Stream covers the same sport and channel mix for a fraction of that.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_ZW",
  },
  {
    slug: "botswana",
    name: "Botswana",
    flag: "🇧🇼",
    iso2: "BW",
    phoneCc: "267",
    cities: ["Gaborone", "Francistown", "Maun", "Lobatse", "Kanye", "Serowe", "Mahalapye"],
    localChannels: ["BTV+", "Botswana Television"],
    isps: ["BTC Fibre", "BoFiNet", "Mascom 5G", "Orange Botswana"],
    payments: ["Mascom MyZaka", "Orange Money BW", "Visa", "Mastercard", "PayPal", "Bitcoin", "USD"],
    currency: { code: "BWP", symbol: "P", usdParityNote: "USD accepted at parity" },
    pricing: [
      { months: 1, price: "P150" },
      { months: 3, price: "P340", tag: "Most popular" },
      { months: 6, price: "P530" },
      { months: 12, price: "P900", tag: "Best value" },
    ],
    hero: {
      h1: "Best IPTV Botswana 2026 — SuperSport and DStv-style channels",
      lead: "SuperSport-style, DStv Africa-style, BTV+ and international folders in 4K — line-up to confirm on WhatsApp. Pay with MyZaka, Orange Money, USD or card. Activated on WhatsApp — no decoder, no contract.",
    },
    meta: {
      title: "IPTV Botswana 2026 — DStv Alternative, SuperSport 4K",
      description: "Best IPTV Botswana — SuperSport in 4K, BTV+ and DStv-style folders. MyZaka, Orange Money, USD. From P150/mo, no decoder.",
    },
    dstvNote: "DStv Compact+ Botswana retails north of P900/mo — Mzansi Stream starts at P150.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_BW",
  },
  {
    slug: "namibia",
    name: "Namibia",
    flag: "🇳🇦",
    iso2: "NA",
    phoneCc: "264",
    cities: ["Windhoek", "Walvis Bay", "Swakopmund", "Oshakati", "Rundu", "Katima Mulilo"],
    localChannels: ["NBC TV", "One Africa TV"],
    isps: ["MTC", "Telecom Namibia", "Paratus", "Powercom"],
    payments: ["EFT NAD", "ZAR direct (parity)", "Visa", "Mastercard", "PayPal", "USD"],
    currency: { code: "NAD", symbol: "N$", usdParityNote: "NAD pegged to ZAR — ZAR accepted at par" },
    pricing: [
      { months: 1, price: "N$199" },
      { months: 3, price: "N$449", tag: "Most popular" },
      { months: 6, price: "N$699" },
      { months: 12, price: "N$1199", tag: "Best value" },
    ],
    hero: {
      h1: "Best IPTV Namibia 2026 — DStv alternative, SuperSport, NBC TV in 4K",
      lead: "Live channels in 4K — SuperSport-style, NBC TV, kykNET and SABC folders, line-up to confirm on WhatsApp. Pay in NAD, ZAR (parity) or USD. Activated on WhatsApp — no decoder, no contract.",
    },
    meta: {
      title: "IPTV Namibia 2026 — DStv Alternative, SuperSport 4K",
      description: "IPTV in Namibia — SuperSport, NBC TV, kykNET, SABC folders in 4K. Pay in NAD, ZAR or USD. From N$199/mo, no decoder.",
    },
    dstvNote: "DStv Premium Namibia is over N$1,000/mo — Mzansi Stream delivers the same sport in 4K from N$199.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_NA",
  },
  {
    slug: "mozambique",
    name: "Moçambique",
    flag: "🇲🇿",
    iso2: "MZ",
    phoneCc: "258",
    cities: ["Maputo", "Matola", "Beira", "Nampula", "Chimoio", "Quelimane"],
    localChannels: ["TVM", "RTP África", "SIC", "TVI", "STV"],
    isps: ["TDM Fibra", "TMcel", "Vodacom Moçambique", "Movitel"],
    payments: ["M-Pesa Moçambique", "mKesh", "USD", "Visa", "Mastercard", "PayPal"],
    currency: { code: "MZN", symbol: "MT", usdParityNote: "USD aceite ao câmbio do dia" },
    pricing: [
      { months: 1, price: "700 MT" },
      { months: 3, price: "1.580 MT", tag: "Mais popular" },
      { months: 6, price: "2.450 MT" },
      { months: 12, price: "4.200 MT", tag: "Melhor valor" },
    ],
    hero: {
      h1: "Melhor IPTV Moçambique 2026 — DStv, SuperSport e canais em 4K",
      lead: "Canais em 4K, futebol ao vivo, filmes e séries. SuperSport, Premier League, TVM, RTP África, SIC — confirme a grelha no WhatsApp. Pague com M-Pesa, mKesh, USD ou cartão. Sem fidelização, sem descodificador.",
    },
    meta: {
      title: "IPTV Moçambique 2026 — Alternativa DStv em 4K",
      description: "IPTV em Moçambique — DStv, SuperSport, TVM em 4K. Pague com M-Pesa, mKesh ou USD. Desde 700 MT/mês.",
    },
    dstvNote: "DStv Compact+ Moçambique custa cerca de 4.000 MT/mês — Mzansi Stream parte de 700 MT.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_MZ",
  },
  {
    slug: "lesotho",
    name: "Lesotho",
    flag: "🇱🇸",
    iso2: "LS",
    phoneCc: "266",
    cities: ["Maseru", "Teyateyaneng", "Mafeteng", "Hlotse", "Mohale's Hoek"],
    localChannels: ["LTV"],
    isps: ["Vodacom Lesotho", "Econet Telecom Lesotho"],
    payments: ["M-Pesa Lesotho", "EcoCash Lesotho", "ZAR direct (parity)", "Visa", "Mastercard"],
    currency: { code: "LSL", symbol: "M", usdParityNote: "LSL = ZAR parity" },
    pricing: [
      { months: 1, price: "M199" },
      { months: 3, price: "M449", tag: "Most popular" },
      { months: 6, price: "M699" },
      { months: 12, price: "M1199", tag: "Best value" },
    ],
    hero: {
      h1: "Best IPTV Lesotho 2026 — SuperSport, kykNET, SABC in 4K",
      lead: "Live channels in 4K — SuperSport PSL, Premier League, kykNET, SABC and LTV folders, line-up to confirm on WhatsApp. Pay in LSL, ZAR (parity), or via M-Pesa and EcoCash. Activated on WhatsApp.",
    },
    meta: {
      title: "IPTV Lesotho 2026 — DStv Alternative, SuperSport 4K",
      description: "Best IPTV Lesotho — SuperSport, SABC, LTV in 4K. Pay with M-Pesa, EcoCash or ZAR. From M199/mo.",
    },
    dstvNote: "DStv Premium in Lesotho retails for over M1,000/mo — Mzansi Stream covers the same sport from M199.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_LS",
  },
  {
    slug: "eswatini",
    name: "Eswatini",
    flag: "🇸🇿",
    iso2: "SZ",
    phoneCc: "268",
    cities: ["Mbabane", "Manzini", "Lobamba", "Big Bend"],
    localChannels: ["Eswatini TV", "Channel S"],
    isps: ["MTN Eswatini", "Eswatini Mobile", "EPTC"],
    payments: ["MTN MoMo Eswatini", "EFT", "ZAR direct (parity)", "Visa", "Mastercard"],
    currency: { code: "SZL", symbol: "E", usdParityNote: "SZL = ZAR parity" },
    pricing: [
      { months: 1, price: "E199" },
      { months: 3, price: "E449", tag: "Most popular" },
      { months: 6, price: "E699" },
      { months: 12, price: "E1199", tag: "Best value" },
    ],
    hero: {
      h1: "Best IPTV Eswatini 2026 — SuperSport, kykNET, SABC in 4K",
      lead: "Live channels in 4K — SuperSport-style, PSL, Premier League, kykNET, SABC and Eswatini TV folders, line-up to confirm on WhatsApp. Pay with MTN MoMo, EFT or ZAR. Activated on WhatsApp.",
    },
    meta: {
      title: "IPTV Eswatini 2026 — DStv Alternative, SuperSport 4K",
      description: "Best IPTV Eswatini — SuperSport, Eswatini TV, SABC in 4K. MTN MoMo, ZAR. From E199/mo.",
    },
    dstvNote: "DStv Premium Eswatini exceeds E1,000/mo — Mzansi Stream delivers the same channels from E199.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_SZ",
  },
  {
    slug: "zambia",
    name: "Zambia",
    flag: "🇿🇲",
    iso2: "ZM",
    phoneCc: "260",
    cities: ["Lusaka", "Kitwe", "Ndola", "Kabwe", "Chingola", "Livingstone"],
    localChannels: ["ZNBC TV1", "ZNBC TV2", "ZNBC TV3", "MUVI TV", "Diamond TV"],
    isps: ["MTN Zambia", "Airtel Zambia", "Zamtel", "Liquid Zambia"],
    payments: ["MTN MoMo Zambia", "Airtel Money", "Visa", "Mastercard"],
    currency: { code: "ZMW", symbol: "K", usdParityNote: "USD welcome" },
    pricing: [
      { months: 1, price: "K260" },
      { months: 3, price: "K590", tag: "Most popular" },
      { months: 6, price: "K920" },
      { months: 12, price: "K1,560", tag: "Best value" },
    ],
    hero: {
      h1: "IPTV in Zambia: compare prices, programmes and devices",
      lead: "Choosing TV for a household in Zambia? Start with the ZNBC bulletin, match or series you actually want. Give the programme title, viewing country and TV model when requesting a written quote.",
    },
    meta: {
      title: "IPTV in Zambia: check programmes and compare prepaid prices",
      description: "Compare prepaid terms for a Zambian household. Check the exact programme, viewing device and total charge before paying by mobile money or card.",
    },
    dstvNote: "Start with a programme or fixture and check which DStv Zambia package carries it. Then ask Mzansi about that same title, viewing location and device before comparing the two prepaid totals.",
    dstvComparisonUrl: "https://www.dstv.com/en-zm/buy/compare-packages/",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_ZM",
  },
  {
    slug: "malawi",
    name: "Malawi",
    flag: "🇲🇼",
    iso2: "MW",
    phoneCc: "265",
    cities: ["Lilongwe", "Blantyre", "Mzuzu", "Zomba"],
    localChannels: ["MBC", "Times TV", "Zodiak TV"],
    isps: ["TNM", "Airtel Malawi", "Access Communications"],
    payments: ["TNM Mpamba", "Airtel Money Malawi", "USD", "Visa", "Mastercard"],
    currency: { code: "MWK", symbol: "MK", usdParityNote: "USD welcome" },
    pricing: [
      { months: 1, price: "MK19,000" },
      { months: 3, price: "MK43,000", tag: "Most popular" },
      { months: 6, price: "MK66,000" },
      { months: 12, price: "MK112,000", tag: "Best value" },
    ],
    hero: {
      h1: "Best IPTV Malawi 2026 — SuperSport, MBC, Times TV in 4K",
      lead: "Live channels in 4K — SuperSport-style, MBC, Times TV, Zodiak TV and DStv Africa-style folders, line-up to confirm on WhatsApp. Pay with TNM Mpamba, Airtel Money or USD. Activated on WhatsApp.",
    },
    meta: {
      title: "IPTV Malawi 2026 — DStv Alternative, SuperSport 4K",
      description: "Best IPTV Malawi — SuperSport, MBC, Times TV in 4K. TNM Mpamba, Airtel Money, USD. From MK19,000/mo.",
    },
    dstvNote: "DStv Premium Malawi is over MK100,000/mo — Mzansi Stream from MK19,000.",
    whatsappEnvKey: "NEXT_PUBLIC_WHATSAPP_MW",
  },
];

export function getSadcCountry(slug: string): SadcCountry | undefined {
  return SADC_COUNTRIES.find((c) => c.slug === slug);
}

export const SADC_SLUGS = SADC_COUNTRIES.map((c) => c.slug);
