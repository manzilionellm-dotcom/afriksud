// components/shared/dict.ts
// Mzansi Stream copy across the 12 P0 locales.
//
// Hero H1/CTA strings for af / zu / xh / pt-mz / en-zw / fr are the
// owner-approved native-language wording defined in the SEO playbook —
// these were drafted by hand to avoid machine-translated nguni copy.
// UK, US and UAE homepages layer local guidance on the English copy.
// Oceania uses a separate offer component.

import type { Copy, Locale } from "./types";
import { deviceList, monthlyEquivalent, plans } from "./plans";
import { DSTV_SA_PRICES } from "../../lib/seo/dstv-sa-prices";

const SITE_LABEL = { brand: "Mzansi Stream" };

function homePriceRows(language: "en" | "fr"): Copy["compare"]["rows"] {
  const french = language === "fr";
  const format = new Intl.NumberFormat(french ? "fr-FR" : "en-GB");
  const money = (amount: number) => `R${format.format(amount)}`;
  const monthly = french ? "par mois" : "monthly";
  const decoder = french ? "sur décodeur" : "on a decoder";
  const dstv = DSTV_SA_PRICES
    .filter((tier) => tier.name === "Starter" || tier.name === "Premium")
    .flatMap((tier) => [
      { service: `DStv Stream ${tier.name}`, payment: `${money(tier.stream)} ${monthly}`, perMonth: money(tier.stream) },
      { service: `DStv ${tier.name} ${decoder}`, payment: `${money(tier.satellite)} ${monthly}`, perMonth: money(tier.satellite) },
    ]);
  const mzansi = plans.filter((plan) => plan.months === 1 || plan.months === 12).map((plan) => ({
    service: `Mzansi Stream · ${plan.months} ${french ? "mois" : plan.months === 1 ? "month" : "months"}`,
    payment: `USD ${format.format(plan.price)} ${french ? "en une fois" : "upfront"}`,
    perMonth: `USD ${format.format(monthlyEquivalent(plan))}`,
    highlight: true,
  }));
  return [...dstv, ...mzansi];
}

// ════════════════════════════════════════════════════════════════════════════
// ENGLISH SOUTH AFRICA (en-ZA) — DEFAULT
// ════════════════════════════════════════════════════════════════════════════
const enZA: Copy = {
  brand: SITE_LABEL.brand,
  top: {
    status: "Servers online · Live WhatsApp support",
    urgency: "🎁 Free 24h trial · No card, no commitment",
  },
  nav: {
    offers: "Pricing",
    channels: "Channels",
    countries: "Your language",
    international: "SA worldwide",
    devices: "Devices",
    cities: "Cities",
    faq: "FAQ",
    setup: "Setup",
    whatsapp: "WhatsApp",
    install: "Install app",
  },
  hero: {
    pill: "No contract · 24h free trial",
    titleA: "Best IPTV South Africa.",
    titleB: "Direct to your screen.",
    lead: "Try live TV, films and series for 24 hours on your own screen. A day pass costs USD 5. One month costs USD 15. Twelve months cost USD 65 upfront. Ask about your programmes and device on WhatsApp.",
    ctaPrices: "See pricing",
    ctaAdvisor: "Talk to an advisor",
    trust: "No contract · WhatsApp activation · Test it on your own line",
  },
  trial: {
    badge: "FREE TRIAL",
    title: "Try it free for 24 hours",
    sub: "No card, no commitment. Message us on WhatsApp and try the service on your Smart TV, Firestick, phone or tablet.",
    cta: "Request your free trial now",
    note: "No contract. No automatic charges.",
  },
  offers: {
    title: "Choose your plan",
    sub: "Pay once for your chosen term. A day pass costs USD 5. One month costs USD 15 and twelve months cost USD 65. Check the current line-up on the free trial.",
    order: "Order via WhatsApp",
    billedOnce: "One-off payment of",
    perMonth: "/mo",
    save: "SAVE",
    bestSeller: "3-MONTH PLAN",
    totalLabel: "one-off",
  },
  planNames: {
    p1: "1 month",
    pday: "Day pass",
    p12: "12 months",
  },
  planPerks: {
    p1: ["SA + sport folders to trial", "4K/UHD quality", "EPG guide included", "WhatsApp support", "No contract"],
    pday: ["One upfront payment", "On-demand titles", "Programme guide", "WhatsApp setup help"],
    p12: ["Twelve months prepaid", "One simultaneous connection", "Programme guide", "WhatsApp support"],
  },
  channels: {
    title: "Browse the channel line-up",
    sub: "Pick a category to preview example channel names — line-up to confirm on WhatsApp.",
    more: "…full line-up to confirm on WhatsApp",
  },
  devices: {
    title: "Works on every device you own",
    sub: "Install on up to 3 devices. We walk you through it on WhatsApp, no matter what you use.",
    list: deviceList,
  },
  vod: {
    title: "Movies and series on demand",
    sub: "Ask on WhatsApp for the current catalogue, then check it on the 24h trial. Availability varies by programme and country.",
    stats: [
      { value: "VOD",      label: "Movies & series" },
      { value: "Live",     label: "TV channels" },
      { value: "4K/UHD",   label: "Max quality" },
      { value: "24h",      label: "Free trial" },
    ],
  },
  compare: {
    title: "DStv and Mzansi Stream prices in South Africa",
    sub: "Subscription prices checked on 26 November 2026, excluding data, installation and add-ons. Check the programmes you want with each provider.",
    headers: ["Plan", "Subscription payment", "Monthly equivalent"],
    sourceLabel: "Official DStv South Africa prices",
    rows: homePriceRows("en"),
  },
  reviews: {
    title: "Customer reviews",
    // POPIA + Omnibus compliance: this list starts empty and only grows
    // with consented, verified customer testimonials (HelloPeter /
    // Trustpilot). Do not seed with invented entries.
    sub: "Be among our first verified customers — leave your HelloPeter review after 30 days of use.",
    items: [],
  },
  trust: {
    title: "Safe, simple sign-up",
    items: [
      { icon: "🧪", title: "Free 24h trial",          desc: "Test on your device before paying." },
      { icon: "⚡", title: "Activated on WhatsApp",   desc: "Request your free trial on WhatsApp. Choose a paid term if it suits you." },
      { icon: "💬", title: "English support",         desc: "Support on WhatsApp." },
      { icon: "🛡️", title: "Check on your device", desc: "Try the picture and sound on your own connection before paying." },
      { icon: "📺", title: "4K on every plan",        desc: "No surcharge for max quality." },
      { icon: "🌐", title: "SA fibre",                desc: "Test it on Vumatel, Openserve, Frogfoot, MTN or Vodacom during the trial." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Can I watch SABC, e.tv and SA free-to-air channels?", a: "SABC 1, 2 and 3, e.tv and the usual SA free-to-air names are the folders most viewers look for. Confirm what actually plays on your 24h trial — we don’t list this as a complete official line-up." },
      { q: "Can I watch the DStv Premiership and the Premier League?", a: "SuperSport PSL, Premier League, Variety, Rugby and Cricket folders are on the lineup. We don't promise every official feed or a buffer-free picture — test the match on the 24h trial." },
      { q: "Is it compatible with TiviMate, IPTV Smarters and Smart TV?", a: "Yes. Works with TiviMate, IPTV Smarters Pro, GSE Smart IPTV and any standard M3U app. We send the M3U link directly via WhatsApp." },
      { q: "Which devices are supported?", a: "Smart TVs (Samsung, LG, Sony), Firestick / Fire TV, Android TV, iPhone, iPad, Android, Android TV Box, MAG Box and PC/Mac. We guide the install for your specific device." },
      { q: "How fast is activation?", a: "Activation is done on WhatsApp after we receive your order and payment. We don't publish a fixed delay." },
      { q: "Is the EPG guide included?", a: "Yes. The full Electronic Programme Guide is included in every plan so you always know what's on now and what's coming up." },
      { q: "Can I watch on multiple devices at the same time?", a: "The standard plan includes one connection. If you need multi-screen for the whole household, message us on WhatsApp and we'll set up a tailored plan." },
      { q: "Do I need a VPN?", a: "Use your usual internet connection and choose the viewing options available in your country." },
      { q: "Does it work outside South Africa?", a: "Tell us your country of residence and the programme you want. Availability depends on the territory, and you can check your supported device before paying." },
      { q: "How do I pay?", a: "Payment is handled on WhatsApp. We accept EFT, SnapScan, Zapper, Yoco, Ozow, Capitec Pay, Visa, Mastercard, PayPal and Bitcoin." },
      { q: "What if the service goes down?", a: "Message us directly on WhatsApp. We treat outages as a support job, not a promise that nothing will ever drop." },
      { q: "Is there a contract? Can I cancel?", a: "No contract and no auto-renewal. You pay once and the service ends at the end of the chosen period. If you want to continue, you renew it manually." },
      { q: "Is Mzansi Stream a DStv alternative?", a: "It is a no-contract option people compare with a DStv decoder. We don't claim every DStv Premium channel, a ranked 'leading' title, or a multiple like '100x more'. Trial the folders you watch." },
      { q: "Do you cover the Springboks rugby and the URC?", a: "Springboks, URC and Currie Cup are the fixtures people ask for, via SuperSport Rugby and Variety folders. Rights and blackouts can still apply — test the match." },
      { q: "Can I watch the IPL cricket and Proteas matches?", a: "SuperSport Cricket / Star Sports-style folders are the usual ask for Proteas and IPL. We don’t guarantee every match or every official feed. Tell us the upcoming games on WhatsApp and test them first." },
      { q: "Will it work with Vumatel, Openserve and other SA fibre?", a: "It runs over any home internet, including Vumatel, Openserve, Frogfoot, Octotel, MetroFibre, MTN Fibre and Vodacom Fibre. The 24h trial is the proof on your line — not a guarantee for every network." },
    ],
  },
  cities: {
    title: "Premium IPTV across South Africa",
    sub: "The best internet TV service, tuned for your province.",
    button: "Contact us",
    items: [
      { name: "Johannesburg", text: "Compare prepaid options in Joburg and test the picture on your home connection." },
      { name: "Cape Town",    text: "Set up for Cape Town. Stormers, Cape Town City FC, URC and PSL folders — test the fixture on your line. We don't promise zero buffering." },
      { name: "Durban",       text: "Built for Durban: AmaZulu FC, Sharks rugby, Indian channels for the local community and the international folders people actually use." },
      { name: "Pretoria",     text: "Mamelodi Sundowns, Bulls rugby, kykNET dramas and the SABC + e.tv pack — ask about your device and the current line-up on WhatsApp." },
      { name: "Gqeberha",     text: "Eastern Cape setup — Chippa United, EP Elephants and the major national folders, confirmed on trial." },
      { name: "Bloemfontein", text: "Bloemfontein Celtic, Free State Cheetahs and SuperSport-style rugby folders with English-language WhatsApp support." },
      { name: "East London",  text: "Streaming in EL over a local line — PSL and Premier League folders to test, not an every-match promise." },
      { name: "Polokwane",    text: "Black Leopards, SABC, kykNET and the international folders people ask for across Limpopo." },
    ],
  },
  setup: {
    title: "Set up your device",
    sub: "Works on Firestick, Smart TV, iPhone, Android and more. We walk you through every step.",
    button: "Get install help",
    steps: [
      { step: "1", text: "Message us on WhatsApp and tell us which device you have." },
      { step: "2", text: "Pick your plan and pay via EFT, SnapScan, Zapper or card." },
      { step: "3", text: "Receive your M3U link and step-by-step guide, then start watching." },
    ],
  },
  international: {
    eyebrow: "SA WORLDWIDE",
    title: "South African viewing guides for people abroad",
    sub: "Live channels in 4K where your line allows. Built for the SA diaspora in the UK, Australia, New Zealand, USA, UAE, Canada, Germany and beyond. SuperSport-style, SABC and kykNET folders — confirm them on the 24h trial.",
    tagline: "Tap your country to see its page.",
    selectCountry: "Pick your country",
    benefitsTitle: "South African TV for people living abroad",
    benefits: [
      { icon: "🌍", title: "Check availability abroad", desc: "Choose your country of residence and check the programme you want there." },
      { icon: "📺", title: "SA channel folders",      desc: "SABC, e.tv, SuperSport-style sport and kykNET are the usual folders — confirm names on the 24h trial." },
      { icon: "⚡", title: "Availability by country",        desc: "Live TV and on-demand rights vary by country and programme. Check your local viewing options before paying." },
      { icon: "💬", title: "Support in English",    desc: "WhatsApp support in English (and Afrikaans on request)." },
    ],
    cta: "Order via WhatsApp",
    ctaSecondary: "My country isn't listed",
  },
  footer: {
    rights: "All rights reserved.",
    note: "Picture quality depends on your line — test it on the 24h trial.",
    legal: "Legal notice",
    privacy: "Privacy policy (POPIA)",
    terms: "Terms & conditions",
    refund: "Satisfaction policy",
  },
  whatsapp: {
    generic: "Hi! I need information about Mzansi Stream.",
    trial: "Hi! I'd like a free 24-hour trial of Mzansi Stream. Can you help?",
    orderMessage: (planName, price, currency) =>
      `Hi! I want to order the ${planName} plan (${price} ${currency}). How do I activate it?`,
  },
  checkout: {
    title: "Order on WhatsApp",
    secureBadge: "Secure transaction",
    close: "Close",
    step1Label: "Step 1",
    step1Title: "Pick your plan length",
    step2Label: "Step 2",
    step2Title: "Your TV or device",
    step2Placeholder: "Select your TV or device…",
    step3Label: "Step 3",
    step3Title: "Your IPTV app",
    step3Placeholder: "Select your IPTV app…",
    step4Label: "Step 4",
    step4Title: "Notes (optional)",
    step4Placeholder: "Anything we should know? Channels you want, sport packs, devices in the home…",
    otherSpecify: "Please specify",
    pillTotal: "total",
    pillBilledOnce: "billed once",
    recapTitle: "Your order",
    recapPlan: "Plan",
    recapDevice: "Device",
    recapApp: "App",
    recapNotes: "Notes",
    recapEmpty: "—",
    cta: "Send on WhatsApp",
    badges: [
      { title: "Activation", desc: "On WhatsApp" },
      { title: "No contract", desc: "Pay once" },
      { title: "Guarantee", desc: "Satisfaction" },
      { title: "Support", desc: "On WhatsApp" },
    ],
    waIntro: "Hi! I'd like to order Mzansi Stream 👇",
    waContext: "From page",
    waNotesLabel: "Notes",
  },
  bot: {
    name: "Lerato",
    greeting1: "Hi there! 👋 I'm Lerato.",
    greeting2: "I can help with pricing, the free trial or the install. What would you like to know?",
    price1: "A day pass costs USD 5. One month is USD 15. A full year is USD 65 paid upfront, equivalent to USD 5.42 per month.",
    price2: "Want to see the pricing or try it free for 24h first?",
    install1: "Firestick and Smart TV both work. Message us with your device model for setup help.",
    install2: "I'll send the step-by-step guide on WhatsApp now.",
    trial1: "Of course! We offer a 24-hour free trial — no card, no commitment.",
    trial2: "Tap below and I'll send the trial link directly on WhatsApp.",
    channels1: "The line-up has SABC, SuperSport-style, Premier League, kykNET and M-Net folders, plus African and international content — confirm what you need on WhatsApp.",
    default1: "I can help with pricing, the free trial, install and device compatibility.",
    default2: "For the fastest reply, message me on WhatsApp 👇",
    typing: "Lerato is typing...",
    online: "Quick to reply",
    quick: ["See pricing 💰", "Try 24h free 🧪", "Firestick help 🔥", "Which channels? 📺"],
  },
  pwa: {
    title: "Install as app",
    sub: "Faster access and offline support.",
    accept: "Install",
    iosTitle: "Add to Home Screen",
    iosHint: 'Tap the share button and then "Add to Home Screen".',
  },
  stickyCta: "★ Try 24h free →",
  trustStrip: {
    customers: "customers",
    activated: "Activated on WhatsApp",
    countries: "countries",
    guarantee: "Satisfaction guarantee",
  },
  payments: { label: "Secure payments" },
};

// ════════════════════════════════════════════════════════════════════════════
// AFRIKAANS (af) — secondary, ~12% SA, high purchasing power
// ════════════════════════════════════════════════════════════════════════════
const af: Copy = {
  ...enZA,
  brand: SITE_LABEL.brand,
  top: {
    status: "Bedieners aanlyn · Lewendige WhatsApp-ondersteuning",
    urgency: "🎁 Gratis 24-uur proeftydperk · Geen kaart, geen verbintenis",
  },
  nav: {
    offers: "Pryse",
    channels: "Kanale",
    countries: "Jou taal",
    international: "SA wêreldwyd",
    devices: "Toestelle",
    cities: "Stede",
    faq: "FAQ",
    setup: "Installasie",
    whatsapp: "WhatsApp",
    install: "Installeer app",
  },
  hero: {
    pill: "Geen kontrak · 24 uur gratis",
    titleA: "Beste IPTV Suid-Afrika.",
    titleB: "Direk op jou skerm.",
    lead: "Een maand kos USD 15, of betaal USD 65 vooruit vir twaalf maande. Probeer Mzansi Stream vir 24 uur op jou eie toestel, sonder ’n bankkaart.",
    ctaPrices: "Sien pryse",
    ctaAdvisor: "Praat met 'n raadgewer",
    trust: "Geen kontrak · WhatsApp-aktivering · Toets dit op jou eie lyn",
  },
  trial: {
    badge: "GRATIS PROEF",
    title: "Probeer dit gratis vir 24 uur",
    sub: "Geen kaart, geen verbintenis. Stuur ons 'n WhatsApp-boodskap en probeer die diens op jou Smart TV, Firestick, foon of tablet.",
    cta: "Vra nou jou gratis proeftydperk aan",
    note: "Geen kontrak. Geen outomatiese heffings.",
  },
  offers: {
    title: "Kies jou pakket",
    sub: "Elke pakket het dieselfde kanaallys, films en reekse, EPG en WhatsApp-ondersteuning. Bevestig die lys op WhatsApp.",
    order: "Bestel via WhatsApp",
    billedOnce: "Eenmalige betaling van",
    perMonth: "/maand",
    save: "BESPAAR",
    bestSeller: "3 MAANDE",
    totalLabel: "eenmalig",
  },
  planNames: {
    p1: "1 maand",
    pday: "Dagpas",
    p12: "12 maande",
  },
  setup: {
    title: "Stel jou toestel op",
    sub: "Werk op Firestick, Smart TV, iPhone, Android en meer. Ons lei jou deur elke stap.",
    button: "Kry hulp met installasie",
    steps: [
      { step: "1", text: "Stuur ons 'n WhatsApp en sê watter toestel jy gebruik." },
      { step: "2", text: "Kies jou pakket en betaal via EFT, SnapScan, Zapper of kaart." },
      { step: "3", text: "Ontvang jou M3U-skakel en gids, en begin kyk." },
    ],
  },
  stickyCta: "★ Probeer 24u gratis →",
};

// ════════════════════════════════════════════════════════════════════════════
// FRENCH (fr) — for francophone African expats in SA + DRC/CIV/Senegal etc.
// ════════════════════════════════════════════════════════════════════════════
const fr: Copy = {
  ...enZA,
  brand: SITE_LABEL.brand,
  top: {
    status: "Serveurs en ligne · Support WhatsApp en direct",
    urgency: "🎁 Essai gratuit 24h · Sans carte, sans engagement",
  },
  nav: {
    offers: "Tarifs",
    channels: "Chaînes",
    countries: "Votre langue",
    international: "SA dans le monde",
    devices: "Appareils",
    cities: "Villes",
    faq: "FAQ",
    setup: "Installation",
    whatsapp: "WhatsApp",
    install: "Installer l'app",
  },
  hero: {
    pill: "Sans engagement · Essai 24h",
    titleA: "Meilleure IPTV Afrique du Sud.",
    titleB: "Direct sur votre écran.",
    lead: "Testez la lecture sur votre appareil pendant 24 heures. Le pass payant coûte 5 USD pour 24 heures, 15 USD pour un mois ou 65 USD pour un an. Demandez la disponibilité de votre programme avant de payer.",
    ctaPrices: "Voir les tarifs",
    ctaAdvisor: "Parler à un conseiller",
    trust: "Sans engagement · Activation WhatsApp · À tester sur votre ligne",
  },
  trial: {
    badge: "ESSAI GRATUIT",
    title: "Essayez gratuitement pendant 24h",
    sub: "Sans carte, sans engagement. Contactez-nous sur WhatsApp et testez le service sur votre Smart TV, Firestick, téléphone ou tablette.",
    cta: "Demander mon essai gratuit",
    note: "Sans engagement. Sans prélèvement automatique.",
  },
  compare: {
    title: "Prix de DStv et Mzansi Stream en Afrique du Sud",
    sub: "Abonnements vérifiés le 26 novembre 2026. La connexion, l’installation et les options s’ajoutent si nécessaire. Vérifiez vos programmes auprès de chaque service.",
    headers: ["Forfait", "Somme à payer", "Équivalent mensuel"],
    sourceLabel: "Tarifs officiels de DStv Afrique du Sud",
    rows: homePriceRows("fr"),
  },
  offers: {
    title: "Choisissez votre forfait",
    sub: "Chaque forfait a la même grille, films et séries, EPG et support WhatsApp. Catalogue à confirmer sur WhatsApp.",
    order: "Commander via WhatsApp",
    billedOnce: "Paiement unique de",
    perMonth: "/mois",
    save: "ÉCONOMISEZ",
    bestSeller: "FORFAIT 3 MOIS",
    totalLabel: "paiement unique",
  },
  planNames: {
    p1: "1 mois",
    pday: "Pass journée",
    p12: "12 mois",
  },
  setup: {
    title: "Installer votre appareil",
    sub: "Fonctionne sur Firestick, Smart TV, iPhone, Android et plus. On vous accompagne étape par étape.",
    button: "Obtenir de l'aide",
    steps: [
      { step: "1", text: "Contactez-nous sur WhatsApp et indiquez votre appareil." },
      { step: "2", text: "Choisissez votre forfait et payez par EFT, carte ou PayPal." },
      { step: "3", text: "Recevez votre lien M3U et le guide, puis lancez la TV." },
    ],
  },
  stickyCta: "★ Essayer 24h gratuit →",
  checkout: {
    title: "Commander sur WhatsApp",
    secureBadge: "Transaction sécurisée",
    close: "Fermer",
    step1Label: "Étape 1",
    step1Title: "Choisis la durée",
    step2Label: "Étape 2",
    step2Title: "Ta TV ou box",
    step2Placeholder: "Sélectionne ta TV ou box…",
    step3Label: "Étape 3",
    step3Title: "Ton appli IPTV",
    step3Placeholder: "Sélectionne ton appli IPTV…",
    step4Label: "Étape 4",
    step4Title: "Notes (facultatif)",
    step4Placeholder: "Quelque chose à nous dire ? Chaînes voulues, packs sport, appareils à la maison…",
    otherSpecify: "Précise s'il te plaît",
    pillTotal: "total",
    pillBilledOnce: "facturé une fois",
    recapTitle: "Ta commande",
    recapPlan: "Plan",
    recapDevice: "Appareil",
    recapApp: "Appli",
    recapNotes: "Notes",
    recapEmpty: "—",
    cta: "Envoyer sur WhatsApp",
    badges: [
      { title: "Activation", desc: "Sur WhatsApp" },
      { title: "Sans engagement", desc: "Paiement unique" },
      { title: "Garantie", desc: "Satisfaction" },
      { title: "Support", desc: "Sur WhatsApp" },
    ],
    waIntro: "Bonjour ! Je souhaite commander Mzansi Stream 👇",
    waContext: "Depuis la page",
    waNotesLabel: "Notes",
  },
};

// ════════════════════════════════════════════════════════════════════════════
// NATIVE-LANGUAGE HERO OVERLAYS
// ----------------------------------------------------------------------------
// Per-locale overrides applied on top of the en-ZA base. Only the strings
// that materially differ from English go here; the rest inherits.
// ════════════════════════════════════════════════════════════════════════════

// isiZulu — hero owner-approved (SEO playbook section B.1).
const zu: Copy = {
  ...enZA,
  top: {
    status: "Iziphunziso zixhumekile · Usekelo lwe-WhatsApp luphila",
    urgency: "🎁 Ukulinga kwamahhala kwama-24h · Akudingeki ikhadi",
  },
  hero: {
    ...enZA.hero,
    pill: "Ukulinga kwamahhala kwama-24h · Akudingeki ikhadi",
    lead: "Izinyanga eziyi-12 zibiza u-USD 65 uma ukhokha kusengaphambili.",
    titleA: "I-IPTV Engcono e-South Africa 2026.",
    titleB: "USD 15 / 1 inyanga.",
    ctaPrices: "Bona izinhlelo",
    ctaAdvisor: "Khuluma nomeluleki",
    trust: "Akukho nkontileka",
  },
  trial: {
    ...enZA.trial,
    cta: "Qala Ukulinga Kwamahhala Kwama-24h",
  },
  stickyCta: "★ Qala kwamahhala 24h →",
  reviews: {
    title: "Izibuyekezo zamakhasimende",
    sub: "Yiba phakathi kwamakhasimende ethu okuqala — shiya isibuyekezo se-HelloPeter sakho ngemuva kwezinsuku ezingu-30 zokusebenzisa.",
    items: [],
  },
};

// isiXhosa — hero owner-approved.
const xh: Copy = {
  ...enZA,
  top: {
    status: "Iiseva zixhumekile · Inkxaso ye-WhatsApp iphila",
    urgency: "🎁 Uvavanyo lwasimahla lweyure ezingama-24 · Akukho khadi",
  },
  hero: {
    ...enZA.hero,
    pill: "Uvavanyo lwasimahla lweyure ezingama-24 · Akukho khadi",
    lead: "Iinyanga ezili-12 zibiza i-USD 65 xa kuhlawulwa kwangaphambili.",
    titleA: "Eyona IPTV Ilungileyo eMzantsi Afrika 2026.",
    titleB: "USD 15 / 1 inyanga.",
    ctaPrices: "Jonga izicwangciso",
    ctaAdvisor: "Thetha necebo",
    trust: "Akukho sivumelwano",
  },
  trial: {
    ...enZA.trial,
    cta: "Qala uvavanyo lwasimahla lweyure ezingama-24",
  },
  stickyCta: "★ Zama simahla iiyure ezingama-24 →",
  reviews: {
    title: "Izimvo zabathengi",
    sub: "Yiba phakathi kwabathengi bethu bokuqala abaqinisekisiweyo — shiya isimvo sakho se-HelloPeter emva kweentsuku ezingama-30 zokusebenzisa.",
    items: [],
  },
};

// Português Moçambique — hero owner-approved.
const ptMZ: Copy = {
  ...enZA,
  top: {
    status: "Servidores em linha · Suporte WhatsApp ao vivo",
    urgency: "🎁 Teste grátis de 24h · Sem cartão, sem compromisso",
  },
  hero: {
    ...enZA.hero,
    pill: "Sem fidelização · Teste 24h",
    titleA: "Melhor IPTV Moçambique 2026.",
    titleB: "Experimente grátis por 24 horas.",
    lead: "Sem cartão, sem compromisso. Fale connosco no WhatsApp e teste o serviço na sua Smart TV, Firestick, telemóvel ou tablet.",
    ctaPrices: "Ver planos",
    ctaAdvisor: "Falar com um consultor",
    trust: "Sem fidelização · Ativação no WhatsApp · Teste na sua própria ligação",
  },
  trial: {
    badge: "TESTE GRÁTIS",
    title: "Experimente grátis por 24 horas",
    sub: "Sem cartão, sem compromisso. Fale connosco no WhatsApp e teste o serviço na sua Smart TV, Firestick, telemóvel ou tablet.",
    cta: "Pedir o meu teste grátis",
    note: "Sem fidelização. Sem cobranças automáticas.",
  },
  stickyCta: "★ Experimentar 24h grátis →",
  reviews: {
    title: "Avaliações dos clientes",
    sub: "Seja um dos nossos primeiros clientes verificados — deixe a sua avaliação no HelloPeter após 30 dias de uso.",
    items: [],
  },
};

// English Zimbabwe — hero owner-approved.
const enZW: Copy = {
  ...enZA,
  top: {
    status: "Servers online · Live WhatsApp support",
    urgency: "🎁 Free 24h trial · No card, no commitment",
  },
  hero: {
    ...enZA.hero,
    titleA: "Best IPTV Zimbabwe 2026.",
    titleB: "Check your device and programme.",
    lead: "Ask about the programme you want to watch in Zimbabwe. Include the model of the screen or streaming device you use. Try playback on the connection you use at home before paying.",
    trust: "No contract · Pay in USD, EcoCash or OneMoney · Test it on your own line",
  },
};

// English diaspora variants share en-ZA copy unless a locale needs its
// own claims. en-gb homepage is live in the UK: soft-sell only — no
// every-match guarantees, no invented expat counts, no 100x, no ratings.
const enGB: Copy = {
  ...enZA,
  hero: {
    ...enZA.hero,
    lead:
      "If you watch from the UK, send the programme or fixture, date and device model. Confirm UK availability and try playback on your home Wi-Fi before paying.",
    trust:
      "South African TV for the UK diaspora · WhatsApp +44 7307 410512 · No contract",
  },
  planPerks: {
    ...enZA.planPerks,
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        q: "Can I watch SABC, e.tv and SA free-to-air channels?",
        a: "SABC 1, 2 and 3, e.tv and the usual SA free-to-air names are the folders most UK viewers look for. Confirm what actually plays on your 24h trial — we don’t list this as a complete official line-up.",
      },
      {
        q: "Can I watch the DStv Premiership and the Premier League?",
        a: "SuperSport-style PSL and Premier League folders are what people usually ask for. We don’t guarantee every match feed or every official broadcast. Tell us the fixtures you care about on WhatsApp +44 7307 410512 and test them on a short trial.",
      },
      { q: "Is it compatible with TiviMate, IPTV Smarters and Smart TV?", a: "Yes. Works with TiviMate, IPTV Smarters Pro, GSE Smart IPTV and any standard M3U app. We send the M3U link directly via WhatsApp." },
      { q: "Which devices are supported?", a: "Smart TVs (Samsung, LG, Sony), Firestick / Fire TV, Android TV, iPhone, iPad, Android, Android TV Box, MAG Box and PC/Mac. We guide the install for your specific device." },
      { q: "How fast is activation?", a: "Activation is done on WhatsApp after we receive your order and payment. We don't publish a fixed delay." },
      { q: "Is the EPG guide included?", a: "Yes. The full Electronic Programme Guide is included in every plan so you always know what's on now and what's coming up." },
      { q: "Can I watch on multiple devices at the same time?", a: "The standard plan includes one connection. If you need multi-screen for the whole household, message us on WhatsApp and we'll set up a tailored plan." },
      { q: "Do I need a VPN?", a: "Use your usual internet connection and choose the viewing options available in your country." },
      { q: "Does it work outside South Africa?", a: "Tell us the country where you will watch. Programme availability varies by territory. Use the country guide and ask about your device before paying." },
      { q: "How do I pay?", a: "Payment is handled on WhatsApp. We accept EFT, SnapScan, Zapper, Yoco, Ozow, Capitec Pay, Visa, Mastercard, PayPal and Bitcoin." },
      { q: "What if the service goes down?", a: "Message us directly on WhatsApp +44 7307 410512. We treat outages as a support job, not a promise that nothing will ever drop." },
      { q: "Is there a contract? Can I cancel?", a: "No contract and no auto-renewal. You pay once and the service ends at the end of the chosen period. If you want to continue, you renew it manually." },
      {
        q: "Is Mzansi Stream a DStv alternative?",
        a: "Mzansi Stream is a DStv-style alternative for South African channels — playlist categories, not an exclusive MultiChoice licence. We don’t claim every DStv Premium channel or “100x more”. Trial the folders you actually watch, then decide.",
      },
      {
        q: "Do you cover the Springboks rugby and the URC?",
        a: "Many SA fans in the UK use IPTV to follow Springboks and URC over home broadband. Rights and blackouts still apply — we don’t promise every official feed for every fixture. Use a short trial to see what plays on your UK connection. WhatsApp +44 7307 410512.",
      },
      {
        q: "Can I watch the IPL cricket and Proteas matches?",
        a: "SuperSport Cricket / Star Sports-style folders are the usual ask for Proteas and IPL. We don’t guarantee every match or every official feed. Message +44 7307 410512 with the upcoming games and test them first.",
      },
      {
        q: "Will it work with Vumatel, Openserve and other SA fibre?",
        a: "On a UK connection, stability depends on your Wi-Fi and ISP. In South Africa we also see it on the usual fibre networks. The 24h trial is the proof on your line — not a guarantee for every network.",
      },
      {
        q: "Soft legal — is this “free illegal streams” or 100% cleared for every Springboks game?",
        a: "No. We don’t offer or market “free illegal streams,” and we never claim “100% legal streams of [network/event].” We give no legal opinion and make no legality or licence claim; licensing, rights, and blackouts still apply. Trial first, keep expectations honest, then decide.",
      },
    ],
  },
  cities: {
    ...enZA.cities,
    items: [
      { name: "Johannesburg", text: "Compare prepaid options in Joburg and test the picture on your home connection." },
      { name: "Cape Town",    text: "Cape Town viewers usually ask for Stormers, Cape Town City FC, URC and PSL folders. We don’t promise every fixture — test the ones you care about first." },
      { name: "Durban",       text: "Built for Durban: AmaZulu FC, Sharks rugby, Indian channels for the local community and the international folders people actually use." },
      { name: "Pretoria",     text: "Mamelodi Sundowns, Bulls rugby, kykNET dramas and the SABC + e.tv pack — ask about your device and the current line-up on WhatsApp." },
      { name: "Gqeberha",     text: "Eastern Cape setup — Chippa United, EP Elephants and the major national folders, confirmed on trial." },
      { name: "Bloemfontein", text: "Bloemfontein Celtic, Free State Cheetahs and SuperSport-style rugby folders with English-language WhatsApp support." },
      { name: "East London",  text: "Streaming in EL over a local line — PSL and Premier League folders to test, not an every-match promise." },
      { name: "Polokwane",    text: "Black Leopards, SABC, kykNET and the international folders people ask for across Limpopo." },
    ],
  },
  international: {
    ...enZA.international,
    benefitsTitle: "Why South Africans in the UK pick Mzansi Stream",
    benefits: [
      { icon: "🌍", title: "Built for SA viewers abroad", desc: "European edges for a London or Manchester lounge. Trial 4K on your own UK broadband — we don’t invent viewer counts." },
      { icon: "📺", title: "SA channel folders",      desc: "SABC, e.tv, SuperSport-style sport and kykNET are the usual folders — confirm names on the 24h trial." },
      { icon: "⚡", title: "No SA decoder rental",        desc: "Check the local broadcaster for the programme and country where you will watch." },
      { icon: "💬", title: "Support in English",    desc: "WhatsApp +44 7307 410512, in English (and Afrikaans on request)." },
    ],
  },
  whatsapp: {
    ...enZA.whatsapp,
    generic: "Hi! I'm in the UK. I need information about Mzansi Stream.",
    trial: "Hi! I'm in the UK. I'd like a free 24-hour trial of Mzansi Stream for SA channels / Springboks. Device: [Firestick / Smart TV].",
  },
};
const enAU: Copy = { ...enZA };
const enUS: Copy = {
  ...enZA,
  hero: {
    ...enZA.hero,
    titleA: "South African TV",
    titleB: "in the United States",
    lead: "Check the US broadcaster for your match, or the exact episode and audio track for a series. Tell us your state, device and viewing time before you choose a prepaid plan in US dollars.",
    trust: "Check US availability · Test on your home Wi-Fi · No automatic renewal",
  },
  trust: {
    title: "Planning a watch party in the US?",
    items: [
      { icon: "🕒", title: "Convert the kickoff", desc: "On December 14, 2026, 8 pm in Johannesburg is 1 pm in New York and 10 am in Los Angeles." },
      { icon: "📺", title: "Check the listing", desc: "Look up the US broadcast by event and date. The channels shown on a South African schedule may differ." },
      { icon: "📶", title: "Try both rooms", desc: "Use the trial on the TV you will watch. A fast phone test beside the router may miss a Wi-Fi issue in the living room." },
    ],
  },
  faq: {
    title: "Watching from the United States",
    items: [
      { q: "Does the time difference change during the year?", a: "Yes. South Africa stays on UTC+2. On July 14, 2026, an 8 pm Johannesburg start was 2 pm in New York and 11 am in Los Angeles. Convert the actual date for your city." },
      { q: "How do I check a South African series in the US?", a: "Search the US catalogue for the season and episode. Check whether it is available live or on demand and open the audio menu to verify the language." },
      { q: "What do I pay for 24 hours?", a: "You can request a free device trial. The separate prepaid day pass costs USD 5. A month costs USD 15, and twelve months cost USD 65 upfront." },
      { q: "Can my family watch two games at once?", a: "The standard plan covers one connection. If two people want to watch at the same time, request the total for two simultaneous streams before paying." },
      { q: "How much data will a two-hour game use?", a: "Check the device’s data counter before and after ten minutes of streaming. If it rises by 250 MB, twelve similar intervals would use about 3 GB. Picture quality and ad breaks can change that estimate." },
    ],
  },
};
const enAE: Copy = {
  ...enZA,
  hero: {
    ...enZA.hero,
    titleA: "South African TV",
    titleB: "in the UAE",
    lead: "Watching from Dubai or Abu Dhabi? Confirm the UAE listing and the local start time. Try your TV on the network you will use and check the total in US dollars before you pay.",
    trust: "UAE programme checks · Plans priced in USD · No automatic renewal",
  },
  trust: {
    title: "Before a late start in the Emirates",
    items: [
      { icon: "🕒", title: "Add two hours", desc: "A 20:00 start in Johannesburg is 22:00 in Dubai and Abu Dhabi throughout the year." },
      { icon: "📅", title: "Check the date", desc: "A 23:00 start in South Africa on 14 December is 01:00 on 15 December in the UAE. Set the reminder for the next day." },
      { icon: "📱", title: "Test where you watch", desc: "A hotel may require each device to sign in separately. Confirm access on the TV as well as your phone." },
    ],
  },
  faq: {
    title: "Watching from the Emirates",
    items: [
      { q: "Will the programme be available to replay in the morning?", a: "Check the UAE provider’s listing for the full replay and its expiry time before relying on catch-up. A highlights clip may be the only recording available." },
      { q: "Is the price in dirhams?", a: "The listed amounts are in USD. A paid day pass costs USD 5, one month costs USD 15 and the upfront annual total is USD 65. Ask your bank about its AED conversion rate and fees." },
      { q: "Is the free device trial the same as the day pass?", a: "They are separate. Request the free trial before buying a pass and ask for the start and end times in Gulf Standard Time." },
      { q: "Can I use a phone and a TV at the same time?", a: "One standard connection allows one active stream. Ask for the two-screen price if you want to keep a second programme playing on your phone." },
      { q: "How do I budget mobile data for a late match?", a: "On a metered connection, measure ten minutes at the quality you intend to use. For example, 150 MB in ten minutes gives about 1.35 GB for 90 minutes. Allow extra for a longer broadcast." },
    ],
  },
};
const enNZ: Copy = { ...enZA };

export const dict: Record<Locale, Copy> = {
  "en-za": enZA,
  "en-gb": enGB,
  "en-au": enAU,
  "en-us": enUS,
  af,
  zu,
  xh,
  "pt-mz": ptMZ,
  "en-zw": enZW,
  fr,
  "en-ae": enAE,
  "en-nz": enNZ,
};

