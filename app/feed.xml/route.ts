import { posts } from "../data/posts";
import { profile } from "../data/profile";
import { siteName, siteUrl } from "../data/metadata";

/** XML needs these five escaped or the feed will not parse. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * RFC 822, which is what RSS wants, built from the post's own ISO date.
 *
 * Done by hand rather than with toUTCString so that nothing in this file
 * depends on a clock or a locale, and so the output is byte identical on every
 * build.
 */
function rfc822(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  // Zeller, so the weekday comes from the date itself rather than from Date.
  const m = month < 3 ? month + 12 : month;
  const y = month < 3 ? year - 1 : year;
  const h =
    (day +
      Math.floor((13 * (m + 1)) / 5) +
      y +
      Math.floor(y / 4) -
      Math.floor(y / 100) +
      Math.floor(y / 400)) %
    7;
  const weekday = DAYS[(h + 6) % 7];
  const dd = String(day).padStart(2, "0");
  return `${weekday}, ${dd} ${MONTHS[month - 1]} ${year} 09:00:00 GMT`;
}

export const dynamic = "force-static";

export async function GET() {
  const items = posts
    .map((post) => {
      const url = `${siteUrl}/writing/${post.slug}`;
      return `    <item>
      <title>${esc(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(post.date)}</pubDate>
      <description>${esc(post.excerpt)}</description>
      <author>${esc(profile.email)} (${esc(profile.name)})</author>
${post.tags.map((tag) => `      <category>${esc(tag)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteName)}</title>
    <link>${siteUrl}</link>
    <description>Engineering writing on React Native, audio, Rust and the tools I build with.</description>
    <language>en</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
