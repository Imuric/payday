import { siteConfig } from "@/config/site";

export function GET() {
  return new Response(
    siteConfig.indexable
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", siteConfig.siteUrl)}\n`
      : "User-agent: *\nDisallow: /\n",
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    },
  );
}
