/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statically type every <Link href> against the real route tree.
  typedRoutes: true,
  // Emit source maps for the production client bundles (the code is public on
  // GitHub anyway) so debugging + Lighthouse's source-map check are satisfied.
  productionBrowserSourceMaps: true,
  // Prefer AVIF (smaller than WebP at the same quality) for optimized images.
  // Next 16 requires non-default qualities to be whitelisted (we use 90).
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  async redirects() {
    // i18n was dropped (English only). Redirect previously-indexed
    // locale-prefixed URLs to their canonical equivalents.
    return [
      { source: "/:locale(en-US|pt-BR)", destination: "/", permanent: true },
      {
        source: "/:locale(en-US|pt-BR)/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // The résumé PDF was renamed; keep the old URL working for existing links.
      { source: "/Resume_EN.pdf", destination: "/cv_adrianoii.pdf", permanent: true },
      // Shareable shortcuts to the Organization of Programming Languages page.
      // Temporary (307) so they can be repointed to a future offering later.
      // The semester (Summer 2026) may be written with the year as 26 or 2026,
      // the season as s or summer, in either order, concatenated or split into
      // path segments — e.g. /opl, /s26/opl, /summer2026/opl, /26/summer/opl,
      // /summer/2026/opl. The patterns below cover every such combination.
      { source: "/opl", destination: "/teaching/comp-3010", permanent: false },
      {
        // concatenated: s26, s2026, summer26, summer2026
        source: "/:sem(s26|s2026|summer26|summer2026)/opl",
        destination: "/teaching/comp-3010",
        permanent: false,
      },
      {
        // year then season: 26/summer, 2026/s, ...
        source: "/:year(26|2026)/:season(s|summer)/opl",
        destination: "/teaching/comp-3010",
        permanent: false,
      },
      {
        // season then year: summer/26, s/2026, ...
        source: "/:season(s|summer)/:year(26|2026)/opl",
        destination: "/teaching/comp-3010",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
