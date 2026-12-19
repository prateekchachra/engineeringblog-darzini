import type { MetadataRoute } from "next";
import { posts } from "./data/posts";
import { siteUrl } from "./data/metadata";

/**
 * Serves /sitemap.xml.
 *
 * Every lastModified comes from the post's own date string rather than from a
 * clock. A bare new Date() is not stable across a prerender and fails the
 * build, which is the same reason every post carries an explicit dateLabel.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const newest = posts[0].date;

  return [
    {
      url: siteUrl,
      lastModified: newest,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/writing`,
      lastModified: newest,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}/writing/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
