import type { Locale } from "../locales";

export type SALanguagePage = {
  slug: string;
  preferredLocale: Locale;
  title: string;
  metaDescription: string;
  hero: { h1: string; lead: string; cta: string };
  source: { name: string; url: string; checked: string };
  radio?: { name: string; url: string };
  plansLabel: string;
  body: { h2: string; paragraphs: string[] }[];
};

export const SA_LANGUAGE_PAGES: SALanguagePage[] = [
  {
    slug: "iptv-afrikaans",
    preferredLocale: "af",
    title: "Afrikaanse TV in Suid-Afrika: waar kry ek ’n kykNET-program?",
    metaDescription: "Vind ’n Afrikaanse reeks op kykNET se amptelike DStv-blad en kyk watter seisoen, episode en intekening jy nodig het.",
    hero: {
      h1: "Waar kry ek ’n Afrikaanse reeks op kykNET?",
      lead: "Begin by kykNET se blad op DStv Suid-Afrika. Soek die reeks se naam en maak seker jy het die regte seisoen en episode.",
      cta: "Vra oor my toestel op WhatsApp",
    },
    source: { name: "kykNET op DStv Suid-Afrika", url: "https://www.dstv.com/en-za/kyknet/", checked: "Bron nagegaan op 7 Desember 2026" },
    plansLabel: "Mzansi Stream se pryse in Amerikaanse dollar",
    body: [{
      h2: "Kan ek die episode op my TV kyk?",
      paragraphs: ["Kyk of die program regstreeks uitgesaai word en of jy dit later kan kyk. Maak die program in DStv se eie diens oop om te sien watter pakket toegang gee. DStv se pakketprys in rand geld vir DStv.", "Skryf jou TV se modelnommer neer. As jy oor Mzansi Stream vra, stuur die model, jou kykland en die reeks se naam. Vra vir bevestiging voordat jy betaal."],
    }],
  },
  {
    slug: "iptv-zulu",
    preferredLocale: "zu",
    title: "SABC Izindaba – isiZulu | Ukhozi FM",
    metaDescription: "SABC News · SABC Izindaba – isiZulu. SABC Radio · Ukhozi FM. Amanani e-IPTV eNingizimu Afrika.",
    hero: {
      h1: "SABC Izindaba – isiZulu",
      lead: "SABC News · SABC Izindaba – isiZulu. SABC Radio · Ukhozi FM.",
      cta: "Xoxa ku-WhatsApp",
    },
    source: { name: "SABC News · On Air · SABC Izindaba – isiZulu", url: "https://elections.sabcnews.com/on-air/", checked: "eNingizimu Afrika · 2026-12-07" },
    radio: { name: "SABC Radio · Ukhozi FM", url: "https://www.ukhozifm.co.za/ukhozifm/frequently-asked-questions/" },
    plansLabel: "Bona izinhlelo · USD",
    body: [{
      h2: "Amanani e-IPTV eNingizimu Afrika",
      paragraphs: ["Inyanga eyodwa ye-Mzansi Stream ibiza u-USD 15. Izinyanga eziyi-12 zibiza u-USD 65 uma ukhokha kusengaphambili."],
    }],
  },
  {
    slug: "iptv-xhosa",
    preferredLocale: "xh",
    title: "SABC Iindaba – isiXhosa | Umhlobo Wenene FM",
    metaDescription: "SABC News · SABC Iindaba – isiXhosa. SABC Radio · Umhlobo Wenene FM. Amaxabiso e-IPTV eMzantsi Afrika.",
    hero: {
      h1: "SABC Iindaba – isiXhosa",
      lead: "SABC News · SABC Iindaba – isiXhosa. SABC Radio · Umhlobo Wenene FM.",
      cta: "Thetha ku-WhatsApp",
    },
    source: { name: "SABC News · On Air · SABC Iindaba – isiXhosa", url: "https://elections.sabcnews.com/on-air/", checked: "eMzantsi Afrika · 2026-12-07" },
    radio: { name: "SABC+ Radio · Umhlobo Wenene FM", url: "https://sabc-plus.com/radio/337/Umhlobo-Wenene-FM" },
    plansLabel: "Jonga izicwangciso · USD",
    body: [{
      h2: "Amaxabiso e-IPTV eMzantsi Afrika",
      paragraphs: ["Inyanga enye ye-Mzansi Stream ixabisa i-USD 15. Iinyanga ezili-12 zibiza i-USD 65 xa kuhlawulwa kwangaphambili."],
    }],
  },
  {
    slug: "iptv-portuguese-mozambique",
    preferredLocale: "pt-mz",
    title: "Programação TVM | Televisão de Moçambique",
    metaDescription: "Televisão de Moçambique · Programação completa do dia. Notícias e Jornais · Desporto. Mzansi Stream · USD.",
    hero: {
      h1: "Programação TVM",
      lead: "Televisão de Moçambique · Programação completa do dia.",
      cta: "Falar no WhatsApp",
    },
    source: { name: "Televisão de Moçambique · Programação completa do dia", url: "https://online.tvm.co.mz/", checked: "Moçambique · 2026-12-07" },
    plansLabel: "Ver planos · USD",
    body: [{
      h2: "Mzansi Stream · USD",
      paragraphs: ["A Mzansi custa USD 15 por um mês ou USD 65 por doze meses pagos à partida."],
    }],
  },
];

export function getSALanguagePage(slug: string): SALanguagePage | undefined {
  return SA_LANGUAGE_PAGES.find((page) => page.slug === slug);
}

export const SA_LANGUAGE_SLUGS = SA_LANGUAGE_PAGES.map((page) => page.slug);
