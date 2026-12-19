import type { Metadata } from "next";
import { getPost } from "./posts";

export const siteUrl = "https://engineeringblog.darzini.com";
export const siteName = "Prateek Chachra, Engineering";

export const author = {
  name: "Prateek Chachra",
  url: "https://github.com/prateekchachra",
};

/**
 * Builds the full metadata block for a post.
 *
 * This exists because Next does not deep merge metadata. A page that declares
 * `openGraph` replaces the layout's whole `openGraph` object, so `url` and
 * `siteName` silently vanished from every post; and a page that declares no
 * `twitter` block inherits the layout's, so twitter:title and
 * twitter:description read as the profile blurb on all seven posts. Slack,
 * iMessage, WhatsApp and X all prefer the twitter tags when they are present,
 * which is why a shared link showed the profile and not the article.
 *
 * Everything a crawler reads is therefore set here, in one place, per post.
 */
/**
 * Canonical plus the feed, together.
 *
 * Next replaces `alternates` wholesale when a page declares it, exactly as it
 * does with `openGraph`. Every page here sets a canonical, so each one was
 * dropping the layout's RSS autodiscovery link without saying so. Building
 * both from one helper is the only way they stay in step.
 */
export function alternatesFor(path: string): Metadata["alternates"] {
  return {
    canonical: `${siteUrl}${path}`,
    types: { "application/rss+xml": `${siteUrl}/feed.xml` },
  };
}

export function postMetadata(slug: string): Metadata {
  const post = getPost(slug);
  if (!post) {
    throw new Error(`postMetadata: no post with slug "${slug}"`);
  }

  const url = `${siteUrl}/writing/${slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [author],
    alternates: alternatesFor(`/writing/${slug}`),
    openGraph: {
      type: "article",
      url,
      siteName,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}
