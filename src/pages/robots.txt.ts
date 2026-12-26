import type { APIRoute } from "astro";

const getRobotsTxt = (sitemapURL: URL) =>
  `
User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`.trim();

export const GET: APIRoute = ({ site }) =>
  new Response(getRobotsTxt(new URL("sitemap-index.xml", site)), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
