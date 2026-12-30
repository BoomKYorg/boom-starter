import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the app update live inside GitHub Codespaces.
  allowedDevOrigins: ["*.app.github.dev"],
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
