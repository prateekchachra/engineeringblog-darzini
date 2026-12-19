import { posts, type Post } from "./posts";
import { profile, skills } from "./profile";
import { author, siteName, siteUrl } from "./metadata";

/**
 * Structured data for the site.
 *
 * Two audiences, one format. Search engines read JSON-LD to build rich
 * results, and the crawlers behind generative answers use the same blocks to
 * work out who wrote a page and when, which is most of what decides whether
 * you get cited rather than paraphrased. Everything here is derived from
 * posts.ts and profile.ts so a schema can never drift from what the page says.
 */

/** Stable @id values, so the graph can point at one Person rather than repeat it. */
export const PERSON_ID = `${siteUrl}/#person`;
export const SITE_ID = `${siteUrl}/#website`;

export function ogImage(slug: string): string {
  return `${siteUrl}/writing/${slug}/opengraph-image`;
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/prateek.jpg`,
    jobTitle: profile.role,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Madrid",
      addressCountry: "ES",
    },
    sameAs: [
      profile.links.github,
      profile.links.linkedin,
      profile.links.portfolio,
      profile.links.music,
    ],
    knowsAbout: skills.flatMap((group) => group.items),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: siteName,
    url: siteUrl,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

/** Home page: the person, the site, and the fact that this page is about him. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      websiteSchema(),
      {
        "@type": "ProfilePage",
        url: siteUrl,
        name: `${profile.name}, ${profile.role}`,
        isPartOf: { "@id": SITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

export function postGraph(post: Post) {
  const url = `${siteUrl}/writing/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.excerpt,
        url,
        mainEntityOfPage: url,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: "en",
        keywords: post.tags,
        articleSection: post.tags[0],
        image: ogImage(post.slug),
        isPartOf: { "@id": SITE_ID },
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
      personSchema(),
      websiteSchema(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Writing", item: `${siteUrl}/writing` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

export function blogGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${siteUrl}/writing#blog`,
        name: `Writing by ${profile.name}`,
        url: `${siteUrl}/writing`,
        inLanguage: "en",
        isPartOf: { "@id": SITE_ID },
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${siteUrl}/writing/${post.slug}#post`,
          headline: post.title,
          description: post.excerpt,
          url: `${siteUrl}/writing/${post.slug}`,
          datePublished: post.date,
          keywords: post.tags,
          author: { "@id": PERSON_ID },
        })),
      },
      personSchema(),
      websiteSchema(),
    ],
  };
}

export { author, siteName, siteUrl };
