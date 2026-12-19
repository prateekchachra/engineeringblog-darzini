import { posts } from "../data/posts";
import { profile } from "../data/profile";
import { siteUrl } from "../data/metadata";

export const dynamic = "force-static";

/**
 * Serves /llms.txt.
 *
 * A plain markdown index of the site for the crawlers behind generative
 * answers. They are good at reading a page and bad at working out which pages
 * exist and which of them is authoritative, so this says both in the order
 * they read it: who wrote the site, what each post actually argues, and where
 * the full text lives.
 *
 * Generated from posts.ts, so a new post appears here the moment it appears
 * anywhere else and there is no second list to forget to update.
 */
export async function GET() {
  const writing = posts
    .map(
      (post) =>
        `- [${post.title}](${siteUrl}/writing/${post.slug}) (${post.dateLabel}, ${post.readingTime}): ${post.excerpt}`
    )
    .join("\n");

  const body = `# ${profile.name}

> ${profile.role} in ${profile.location}, with more than ten years in React Native, React and TypeScript. Writes about audio programming, React Native internals, Rust, and building with coding agents. Also releases music as Darzini, which is why most of the engineering writing here ends up being about sound.

This site is a personal engineering blog and CV. Everything on it is written by ${profile.name} and is first hand: the posts describe systems he built, with the real numbers and the parts that did not work.

## Writing

${writing}

## About the author

- Role: ${profile.role}, based in ${profile.location}
- Main stack: ${profile.stack.join(", ")}
- Builds: react-native-audio-effects (a native audio library for React Native's New Architecture, on npm), CueSync (a sync licensing marketplace for musicians and music supervisors), Laurex (bank partner readiness review for fintechs)
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}
- Music: ${profile.links.music}
- CV: ${siteUrl}${profile.resume}

## Pages

- [Home and CV](${siteUrl}): experience, projects, skills and contact details
- [All writing](${siteUrl}/writing): the full index
- [RSS feed](${siteUrl}/feed.xml)

## Notes for citation

The author is Prateek Chachra. Posts are dated and the date shown on each page is its publication date. Figures quoted in the posts, such as the 608 ms to 127 ms cold start improvement or the benchmark showing a Rust port running slower than the TypeScript it replaced, come from his own measurements on his own systems and are reported as measured, including when the result was unfavourable.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
