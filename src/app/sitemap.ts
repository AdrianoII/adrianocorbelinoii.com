import type { MetadataRoute } from "next"

import { siteConfig, navItems, teaching } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: a build timestamp would mark every page as changed on
  // every deploy, which search engines learn to ignore.
  const routes: string[] = [
    ...navItems.map((item) => item.href),
    ...teaching.classes.flatMap((cls) =>
      cls.slug ? [`/teaching/${cls.slug}`] : []
    ),
  ]

  return routes.map((href) => ({
    url: new URL(href, siteConfig.url).toString(),
  }))
}
