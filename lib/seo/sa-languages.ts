import type { Locale } from "../locales";

export type SALanguagePage = {
  slug: string;
  preferredLocale: Locale;
  title: string;
  metaDescription: string;
  hero: { h1: string; lead: string; cta: string };
  source: { name: string; url: string; checked: string };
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
    title: "Ngingazitholaphi izindaba zesiZulu eNingizimu Afrika?",
    metaDescription: "Thola i-SABC Izindaba ngesiZulu. Hlola usuku lohlelo nokuthi lusakazwa bukhoma noma seluqoshiwe.",
    hero: {
      h1: "Ngingazitholaphi izindaba zesiZulu?",
      lead: "ENingizimu Afrika, bheka i-SABC Izindaba ekhasini le-SABC News elithi On Air. Khetha uhlelo lwesiZulu bese uhlola usuku lwalo.",
      cta: "Buza nge-WhatsApp",
    },
    source: { name: "SABC News · SABC Izindaba (isiZulu)", url: "https://elections.sabcnews.com/on-air/", checked: "Umthombo uhlolwe mhla ziyi-7 kuDisemba 2026" },
    plansLabel: "Amanani e-Mzansi Stream ngamadola aseMelika",
    body: [{
      h2: "Ngazi kanjani ukuthi izindaba zisakazwa bukhoma?",
      paragraphs: ["Bheka usuku nehora ngaphambi kokuvula ividiyo. Isiqeshana sezindaba zokhetho singaba esiqoshiwe. Uma ufuna izindaba zanamuhla, hlola uhlelo losuku kumsakazi.", "Uma udinga usizo nge-TV yakho, thumela igama lohlelo, izwe okulo nemodeli ye-TV. Cela ukuqinisekiswa kokuthi ungabuka kanjani ngaphambi kokukhokha."],
    }],
  },
  {
    slug: "iptv-xhosa",
    preferredLocale: "xh",
    title: "Ndingazifumana phi iindaba zesiXhosa kumabonakude?",
    metaDescription: "Khangela i-SABC Iindaba ngesiXhosa eMzantsi Afrika. Hlola ulwimi, umhla neenkcukacha zevidiyo phambi kokuyibukela.",
    hero: {
      h1: "Ndingazifumana phi iindaba zesiXhosa?",
      lead: "EMzantsi Afrika, vula iphepha le-SABC News elithi On Air uze ukhangele i-SABC Iindaba – isiXhosa. Jonga umhla wevidiyo ukuze ufumane usasazo olufunayo.",
      cta: "Buza kuWhatsApp",
    },
    source: { name: "SABC News · SABC Iindaba (isiXhosa)", url: "https://elections.sabcnews.com/on-air/", checked: "Umthombo uhlolwe nge-7 kaDisemba 2026" },
    plansLabel: "Amaxabiso e-Mzansi Stream ngeedola zaseMelika",
    body: [{
      h2: "Ndisikhetha njani isiqendu esifanelekileyo?",
      paragraphs: ["Khangela igama elithi Iindaba nesihloko sendaba oyifunayo. Qala udlale isiqendu esifutshane uze umamele ukuba ulwimi luyahambelana na nolo ulufunayo. Ukuba ukhetha imibhalo engezantsi, jonga ukuba ikhona na kuloo vidiyo.", "Xa ucela uncedo, chaza ilizwe okulo, imodeli yesixhobo sakho negama lesiqendu. Cela iinkcukacha zokufikelela kuso ngaphambi kokuhlawula."],
    }],
  },
  {
    slug: "iptv-portuguese-mozambique",
    preferredLocale: "pt-mz",
    title: "Onde consultar a programação da TVM em Moçambique?",
    metaDescription: "Consulte a grelha da Televisão de Moçambique e confirme se o programa que procura está em directo ou já passou.",
    hero: {
      h1: "Onde vejo a programação da TVM em Moçambique?",
      lead: "Abra a grelha oficial da Televisão de Moçambique. Procure o nome do programa e confirme a hora e o estado da emissão antes de abrir o leitor.",
      cta: "Perguntar pelo WhatsApp",
    },
    source: { name: "TVM · Televisão de Moçambique", url: "https://online.tvm.co.mz/", checked: "Fonte consultada em 7 de Dezembro de 2026" },
    plansLabel: "Consultar os preços da Mzansi Stream em dólares americanos",
    body: [{
      h2: "O programa já começou ou posso vê-lo mais tarde?",
      paragraphs: ["Na grelha do dia, a TVM distingue as emissões em curso das que já passaram e das que ainda vão começar. Uma entrada na grelha, por si só, não confirma que existe uma gravação disponível. Verifique se a TVM oferece uma repetição.", "Se estiver fora de Moçambique, confirme o acesso no país onde vai ver o programa. Para pedir ajuda, indique o modelo do televisor ou telemóvel, o programa e o país. Confirme a moeda e o valor total da oferta antes de pagar."],
    }],
  },
];

export function getSALanguagePage(slug: string): SALanguagePage | undefined {
  return SA_LANGUAGE_PAGES.find((page) => page.slug === slug);
}

export const SA_LANGUAGE_SLUGS = SA_LANGUAGE_PAGES.map((page) => page.slug);
