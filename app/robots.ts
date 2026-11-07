import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://campeos.com";

// Everything under the app itself (dashboard, builder, settings, etc.) is
// private and behind auth anyway, so there's nothing there for Google to
// index — just keep crawlers off it and point them at the sitemap for
// the pages that actually matter (marketing page, blog).
//
// /auth is NOT in that list on purpose — it's the public sign-in/sign-up
// gateway page itself (not behind auth), and it's exactly the kind of
// page Google pulls a "Sign in" sitelink from once a site has enough
// trust, the way ClickFunnels has one pointing at their own login page.
// Blocking it would have permanently ruled that out.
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
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
