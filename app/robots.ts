import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://campeos.com";

// Everything under the app itself (dashboard, builder, settings, etc.) is
// private and behind auth anyway, so there's nothing there for Google to
// index — just keep crawlers off it and point them at the sitemap for
// the pages that actually matter (marketing page, blog).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/dashboard",
        "/builder",
        "/campaigns",
        "/offers",
        "/settings",
        "/winning-copy",
        "/buyer-insights",
        "/daily",
        "/onboarding",
        "/billing",
        "/welcome",
        "/auth",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
