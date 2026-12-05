import catalog from "./data.mjs";
import { WA_NUMBER } from "../../../../components/shared/wa-neutral";
const site = { ...catalog, phone: WA_NUMBER };
import { renderGuide } from "../../device-workshop/[[...parts]]/render.mjs";

export const dynamic = "force-dynamic";

export function GET(request) {
  const page = renderGuide(site, request.url);
  if (!page) {
    return new Response(null, { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }
  const custom = new URL(request.url).search.length > 0;
  return new Response(page.html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Language": site.lang,
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": page.indexable ? "index, follow" : "noindex, follow",
      "Cache-Control": custom ? "private, no-store" : "public, max-age=0, s-maxage=86400, stale-while-revalidate=300",
    },
  });
}
