import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds the public pages into out/ for GitHub Pages (see .github/workflows/deploy.yml).
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport && { output: "export", trailingSlash: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
