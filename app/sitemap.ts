import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import viewingGuideUrls from "../lib/viewing-guide-paths.json";
import { footballSitemapEntries } from "../lib/seo/football-guides";
// app/sitemap.ts

import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from "../lib/locales";
import { indexableCanonicalLocale } from "../lib/seo/indexability";
import { dstvComparisonLanguages } from "../lib/seo/dstv-alternative";
import { trialLocales, trialLanguages } from "../lib/seo/oceania-route";
import { hreflangFor, hreflangForProgrammatic, localeUrl } from "../lib/url";
import { SADC_SLUGS } from "../lib/seo/sadc-countries";
import { SA_CITY_SLUGS } from "../lib/seo/cities";
import { COMPETITOR_SLUGS } from "../lib/seo/competitors";
import { dstvGuides, guidePath } from "../lib/seo/dstv-guides";
import { SITE_URL } from "../lib/url";
import { BLOG_POSTS, BLOG_SLUGS } from "../lib/seo/blog-posts";
import { LEGAL_SLUGS, isNoindexLegal } from "../lib/seo/legal";
import { SA_LANGUAGE_PAGES } from "../lib/seo/sa-languages";
import { SA_ABROAD_SLUGS, SA_ABROAD_COUNTRIES } from "../lib/seo/sa-abroad";
import { COMMUNITY_SLUGS } from "../lib/seo/communities";
import { PILLARS, PILLAR_SLUGS } from "../lib/seo/pillars";
import { DEVICES, DEVICE_SLUGS } from "../lib/seo/devices";

type SitemapEntry = MetadataRoute.Sitemap[number];

// lastmod is emitted only when the content file carries a real date.
// A build-time `new Date()` made every deploy look like a content change.

function parseDate(d: string | undefined): Date | undefined {
  if (!d) return undefined;
  const parsed = new Date(d);
  return isNaN(parsed.getTime()) ? undefined : parsed;
}

function withAlternates(
  path: string,
  priority: number,
  changeFrequency: SitemapEntry["changeFrequency"] = "weekly",
  lastModified?: Date,
  languages?: Record<string, string>
): SitemapEntry {
  return {
    url: localeUrl(DEFAULT_LOCALE, path),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
    alternates: {
      languages: languages ?? hreflangForProgrammatic(DEFAULT_LOCALE, path)!,
    },
  };
}

function existingSitemap(): MetadataRoute.Sitemap {
  const entries: SitemapEntry[] = [];

  // Home — every locale variant gets its own entry, anchored on en-za as canonical.
  entries.push(withAlternates("/", 1.0, "weekly", undefined, hreflangFor("/")));
  for (const locale of LOCALES.filter((l) => l !== DEFAULT_LOCALE)) {
    entries.push({
      url: localeUrl(locale, "/"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: hreflangFor("/") },
    });
  }

  // Pillar SEO pages.
  entries.push(withAlternates("/dstv-alternative", 0.95, "weekly", undefined, dstvComparisonLanguages));
  entries.push(withAlternates("/blog", 0.7, "weekly"));
  entries.push(withAlternates("/referral", 0.5, "monthly"));
  entries.push(withAlternates("/affiliate", 0.5, "monthly"));
  for (const locale of trialLocales) {
    entries.push({
      url: localeUrl(locale, "/free-trial"),
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { languages: trialLanguages },
    });
  }

  // Head-term pillars — use per-pillar `dateModified` so the sitemap
  // reflects actual content freshness instead of the build date.
  for (const pillar of PILLARS) {
    entries.push(
      withAlternates(
        `/${pillar.slug}`,
        0.9,
        "monthly",
        parseDate(pillar.dateModified)
      )
    );
  }
  void PILLAR_SLUGS;

  // Section hubs / listing pages.
  entries.push(withAlternates("/cities", 0.8, "monthly"));
  entries.push(withAlternates("/vs", 0.8, "monthly"));
  entries.push(withAlternates("/sadc", 0.8, "monthly"));
  entries.push(withAlternates("/sa-abroad", 0.8, "monthly"));
  entries.push(withAlternates("/communities", 0.7, "monthly"));
  entries.push(withAlternates("/devices", 0.8, "monthly"));

  // Device install pages (under /devices/[slug]/ — Hisense, LG, Sony, etc.).
  for (const device of DEVICES) {
    entries.push(
      withAlternates(
        `/devices/${device.slug}`,
        0.7,
        "monthly",
        parseDate(device.dateModified)
      )
    );
  }
  void DEVICE_SLUGS;

  // SADC countries (8 × default locale anchor with hreflang alternates).
  for (const slug of SADC_SLUGS) {
    entries.push(withAlternates(`/sadc/${slug}`, 0.85, "monthly"));
  }

  // SA cities.
  for (const slug of SA_CITY_SLUGS) {
    entries.push(withAlternates(`/cities/${slug}`, 0.75, "monthly"));
  }

  // Versus competitors.
  for (const slug of COMPETITOR_SLUGS) {
    entries.push(withAlternates(`/vs/${slug}`, 0.8, "monthly"));
  }

  // SA-language landing pages. Canonical is the native locale (the body
  // language). Other locales 301, so they must not appear in the sitemap.
  for (const page of SA_LANGUAGE_PAGES) {
    const owner = page.preferredLocale as Locale;
    const url = localeUrl(owner, `/language/${page.slug}`);
    entries.push({
      url,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          [LOCALE_META[owner].hreflang]: url,
          "x-default": url,
        },
      },
    });
  }

  // Blog posts — prefer dateModified when a guide carries one.
  for (const post of BLOG_POSTS) {
    entries.push(
      withAlternates(
        `/blog/${post.slug}`,
        0.6,
        "monthly",
        parseDate(post.dateModified ?? post.datePublished)
      )
    );
  }
  void BLOG_SLUGS;
  entries.push({ url: localeUrl("fr", "/blog"), changeFrequency: "weekly", priority: 0.7 });
  for (const guide of dstvGuides) {
    const url = SITE_URL + guidePath(guide);
    entries.push({ url, lastModified: parseDate(guide.published), alternates: { languages: { [guide.language]: url, "x-default": url } } });
  }

  // popia, terms and about stay reachable and linked, but out of the sitemap.
  for (const slug of LEGAL_SLUGS) {
    if (isNoindexLegal(slug)) continue;
    entries.push(withAlternates(`/legal/${slug}`, 0.4, "yearly"));
  }

  // SA diaspora abroad — canonical lives on the preferred locale per
  // country (e.g. /en-gb/sa-abroad/uk/ rather than /en-za/...).
  for (const country of SA_ABROAD_COUNTRIES) {
    void SA_ABROAD_SLUGS; // tree-shake guard
    const canonicalLocale = indexableCanonicalLocale(country.preferredCanonicalLocale);
    const url = localeUrl(canonicalLocale, `/sa-abroad/${country.slug}`);
    entries.push({
      url,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          [LOCALE_META[canonicalLocale].hreflang]: url,
          "x-default": url,
        },
      },
    });
  }

  // Foreign communities in SA — always canonicalises to en-za.
  for (const slug of COMMUNITY_SLUGS) {
    entries.push(withAlternates(`/communities/${slug}`, 0.75, "monthly"));
  }

  // Reference: LOCALE_META is wired here purely to validate the helpers
  // resolve every locale — strips out at tree-shake time.
  void LOCALE_META;

  return entries;
}

function mainPages(): MetadataRoute.Sitemap {
  return [...existingSitemap(), ...viewingGuideUrls.map(url => ({ url })), ...footballSitemapEntries()];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainPages();
  // Reuse the canonical URLs emitted by device-desk/render.mjs before next build.
  const source = join(process.cwd(), "public", "device-help", "map.xml");
  if (process.env.NODE_ENV !== "production" && !existsSync(source)) return pages;
  const xml = readFileSync(source, "utf8");
  const seen = new Set(pages.map(page => page.url));
  for (const match of Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g))) {
    const url = match[1];
    if (!seen.has(url)) {
      pages.push({ url });
      seen.add(url);
    }
  }
  return pages;
}
