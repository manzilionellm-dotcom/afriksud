import { footballSitemapEntries } from "../../lib/seo/football-guides";

export const dynamic = "force-static";

export function GET() {
  const entries = footballSitemapEntries().map(({ url, lastModified }) =>
    "<url><loc>" + url.replace(/&/g, "&amp;").replace(/</g, "&lt;") +
    "</loc><lastmod>" + lastModified.toISOString().slice(0, 10) + "</lastmod></url>"
  ).join("\n");
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + "\n</urlset>", {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
