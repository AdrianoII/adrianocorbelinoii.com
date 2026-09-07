import type { Metadata, Route } from "next"

import { siteConfig } from "@/content/site"

// Open Graph fields shared by every page. Next does not deep-merge nested
// metadata objects, so a page that sets `openGraph` at all must restate them.
export const sharedOpenGraph = {
  type: "website",
  siteName: siteConfig.name,
  locale: "en_US",
  images: ["/profile.jpg"],
} satisfies Metadata["openGraph"]

type PageMeta = {
  // the page's own path; `Route` (typedRoutes) rejects paths that do not exist
  path: Route
  // omit to inherit the layout defaults (used by the home page)
  title?: string
  description?: string
}

// Builds a page's metadata from one path so canonical and og:url always agree.
// Title and description flow into og:/twitter: tags automatically.
export function pageMetadata({ path, title, description }: PageMeta): Metadata {
  return {
    ...(title !== undefined && { title }),
    ...(description !== undefined && { description }),
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, url: path },
    twitter: { card: "summary" },
  }
}
