import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  experimental: {
    // Set by the 16.4.2 to 16.5.3 security upgrade.
    agentUpgrade: "security",
  },
  /**
   * Slugs that were published and then renamed. Both of these were live long
   * enough to be linked, so they redirect rather than 404.
   */
  async redirects() {
    return [
      {
        source: "/writing/grokbot-claude-code-codex-antigravity",
        destination: "/writing/comparing-the-different-ais",
        permanent: true,
      },
      {
        source: "/writing/which-oscillator-to-reach-for",
        destination: "/writing/about-different-oscillators",
        permanent: true,
      },
      {
        source: "/writing/writing-down-what-warmer-means",
        destination: "/writing/an-agent-for-sound-design",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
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
