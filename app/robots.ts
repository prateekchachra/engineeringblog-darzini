import type { MetadataRoute } from "next";
import { siteUrl } from "./data/metadata";

/**
 * Serves /robots.txt.
 *
 * The AI crawlers are listed by name and allowed on purpose. They are the ones
 * that decide whether this site gets quoted inside an answer rather than
 * ignored, and several of them read robots.txt separately from the search
 * crawler of the same company, so an unnamed agent is not an allowed one.
 * To keep one of them out later, give it a Disallow of "/" here.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot",
          "Applebot-Extended",
          "Bingbot",
          "CCBot",
        ],
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
