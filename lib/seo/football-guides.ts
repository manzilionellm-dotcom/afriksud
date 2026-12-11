import diaspora from "../../content/football-diaspora.json";
import dstv from "../../content/football-dstv.json";
import competitions from "../../content/football-competitions.json";
import { SITE_URL } from "../url";
import { SITE } from "../../components/shared/site";

export type FootballCategory = "diaspora" | "dstv" | "competitions" | "matchday";
export type FootballGuide = {
  slug: string;
  category: FootballCategory;
  title: string;
  description: string;
  keyword: string;
  answer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    steps?: string[];
    table?: { headers: string[]; rows: string[][] };
  }[];
  checklist: string[];
  sources: { label: string; url: string }[];
  country?: string;
  timezone?: string;
};

export const FOOTBALL_REVIEWED = "2026-12-11";
export const FOOTBALL_PATH = "/en-za/football";
export const FOOTBALL_URL = SITE_URL + FOOTBALL_PATH;
export const FOOTBALL_CATEGORIES: { id: FootballCategory; label: string; description: string }[] = [
  { id: "diaspora", label: "Football by country", description: "Find the local broadcaster and check your viewing options." },
  { id: "dstv", label: "DStv help", description: "Understand packages, account access and playback problems." },
  { id: "competitions", label: "Teams & competitions", description: "Find official fixtures, coverage and competition information." },
  { id: "matchday", label: "Plan your match", description: "Check kickoff times, replays and the details that matter before paying." },
];

export const FOOTBALL_GUIDES = [...diaspora, ...dstv, ...competitions] as FootballGuide[];
const guideBySlug = new Map(FOOTBALL_GUIDES.map((guide) => [guide.slug, guide]));

export function footballGuide(slug: string): FootballGuide | undefined {
  return guideBySlug.get(slug);
}

export function footballPath(slug?: string): string {
  return slug ? FOOTBALL_PATH + "/" + slug : FOOTBALL_PATH;
}

export function footballUrl(slug?: string): string {
  return SITE_URL + footballPath(slug);
}

export function footballAlternates(slug?: string) {
  const canonical = footballUrl(slug);
  // These are English articles, not twelve unreviewed translations.
  return { canonical, languages: { en: canonical, "x-default": canonical } };
}

export function footballContact(guide?: FootballGuide) {
  const source = footballUrl(guide?.slug);
  const message = [
    "Hello Mzansi Stream, I need help with a football viewing question.",
    "Viewing country: " + (guide?.country ?? "___"),
    "Device and model: ___",
    "Competition, teams and match date: ___",
    "My question: ___",
    "Source: " + source,
  ].join("\n");
  return { message, href: "https://wa.me/" + SITE.whatsappPhone.replace(/\D/g, "") + "?text=" + encodeURIComponent(message) };
}

export function relatedFootballGuides(guide: FootballGuide): FootballGuide[] {
  const terms = new Set((guide.keyword + " " + guide.title).toLowerCase().split(/\W+/).filter((term) => term.length > 3));
  return FOOTBALL_GUIDES.filter((item) => item.slug !== guide.slug)
    .map((item) => ({
      item,
      score: (item.category === guide.category ? 3 : 0) +
        (item.keyword + " " + item.title).toLowerCase().split(/\W+/).filter((term) => terms.has(term)).length,
    }))
    .sort((a, b) => b.score - a.score || a.item.slug.localeCompare(b.item.slug))
    .slice(0, 4)
    .map(({ item }) => item);
}

export function footballSitemapEntries() {
  return [footballUrl(), ...FOOTBALL_GUIDES.map((guide) => footballUrl(guide.slug))]
    .map((url) => ({ url, lastModified: new Date(FOOTBALL_REVIEWED + "T00:00:00Z") }));
}
