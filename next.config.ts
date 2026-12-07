import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Case studies are authored as app/work/<slug>/page.mdx.
  pageExtensions: ["ts", "tsx", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  // No /work index yet; send trimmed URLs to the home page's work section.
  // Temporary (307) so it can be replaced by a real index page later.
  redirects: async () => [{ source: "/work", destination: "/#work", permanent: false }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
