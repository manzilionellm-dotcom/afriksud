import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const batches = [
  ["content/football-diaspora.json", 25],
  ["content/football-dstv.json", 30],
  ["content/football-competitions.json", 45],
];
const guides = batches.flatMap(([file, count]) => {
  const data = JSON.parse(readFileSync(file, "utf8"));
  assert.equal(data.length, count, file + " has the expected article count");
  return data;
});
assert.equal(guides.length, 100);
for (const field of ["slug", "title", "description", "keyword"]) {
  assert.equal(new Set(guides.map((guide) => guide[field].toLowerCase().trim())).size, 100, field + " is unique");
}
const bodies = new Set();
const wordCounts = [];
const warnings = [];
const plannerSource = readFileSync("components/football/KickoffPlanner.tsx", "utf8");
for (const guide of guides) {
  const name = guide.slug;
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert(["diaspora", "dstv", "competitions", "matchday"].includes(guide.category), name + " category");
  assert(guide.title.length <= 95, name + " title length");
  assert(guide.description.length >= 90 && guide.description.length <= 200, name + " description length");
  assert(guide.answer.split(/\s+/).length >= 25, name + " direct answer");
  assert(guide.sections.length >= 3, name + " at least three useful sections");
  assert.equal(new Set(guide.sections.map((section) => section.heading)).size, guide.sections.length, name + " section headings");
  assert(guide.checklist.length >= 3, name + " actionable checklist");
  assert(guide.sources.length >= 1, name + " cited source");
  const urls = new Set();
  for (const source of guide.sources) {
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:", name + " source HTTPS");
    assert(!url.username && !url.password, name + " no credentials in source");
    assert(source.label.length > 4, name + " source label");
    assert(!urls.has(source.url), name + " repeated source");
    urls.add(source.url);
  }
  for (const section of guide.sections) {
    assert(section.paragraphs.length > 0, name + " section text");
    if (section.table) {
      assert(section.table.headers.length >= 2, name + " table headers");
      for (const row of section.table.rows) assert.equal(row.length, section.table.headers.length, name + " table shape");
    }
  }
  if (guide.timezone) {
    new Intl.DateTimeFormat("en", { timeZone: guide.timezone });
    assert(plannerSource.includes('["' + guide.timezone + '"'), name + " kickoff planner supports the default zone");
  }
  const body = [guide.answer, ...guide.sections.flatMap((section) => [
    section.heading, ...section.paragraphs, ...(section.steps ?? []),
    ...(section.table?.rows.flat() ?? []),
  ]), ...guide.checklist].join(" ");
  assert(!bodies.has(body), name + " duplicate article");
  bodies.add(body);
  const words = body.split(/\s+/).length;
  wordCounts.push(words);
  assert(words >= 230, name + " needs enough substance: " + words + " words");
  assert(!/TO_FILL_BY_OWNER|\{\{(?:TODO|TBD|PLACEHOLDER)/i.test(body), name + " unresolved placeholder");
  assert(!/<script|<iframe|<div|<p>/i.test(body), name + " HTML in plain text");
  if (guide.description.length > 165) warnings.push(name + ": long description (" + guide.description.length + ")");
}

if (process.argv.includes("--built")) {
  const paths = ["", ...guides.map((guide) => "/" + guide.slug)];
  for (const suffix of paths) {
    const file = ".next/server/app/en-za/football" + (suffix || "") + ".html";
    assert(existsSync(file), "Prerender exists: " + file);
    const html = readFileSync(file, "utf8");
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, file + " one H1");
    const canonical = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].map((match) => match[0]);
    assert.equal(canonical.length, 1, file + " one canonical");
    assert(canonical[0].includes('href="https://iptvmzansi.com/en-za/football' + suffix + '"'), file + " canonical");
    assert(!/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), file + " indexable");
    assert(html.includes('type="application/ld+json"'), file + " structured data");
    assert(html.includes('data-track-placement="Football-Support"'), file + " contact attribution");
    for (const match of html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)) {
      const url = new URL(match[1].replace(/&amp;/g, "&"));
      assert(url.searchParams.get("text")?.includes("iptvmzansi.com"), file + " contact page source");
    }
  }
  const sitemap = readFileSync(".next/server/app/football-sitemap.xml.body", "utf8");
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 101, "Football sitemap has hub + 100 guides");
  for (const guide of guides) assert(sitemap.includes("/football/" + guide.slug + "</loc>"), guide.slug + " sitemap");
}

console.log(JSON.stringify({
  articles: guides.length, categories: Object.fromEntries(["diaspora", "dstv", "competitions", "matchday"].map((category) => [category, guides.filter((guide) => guide.category === category).length])),
  words: { min: Math.min(...wordCounts), max: Math.max(...wordCounts), total: wordCounts.reduce((sum, value) => sum + value, 0) },
  warnings, builtChecked: process.argv.includes("--built"), status: "PASS",
}, null, 2));
