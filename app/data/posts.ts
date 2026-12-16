export type Post = {
  slug: string;
  title: string;
  /** Shown under the title on the post, and as the card summary on the index. */
  excerpt: string;
  /** ISO date, used for sorting and the <time> element. */
  date: string;
  /** Human-readable date. Kept explicit so no Date() runs during prerender. */
  dateLabel: string;
  readingTime: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "grokbot-claude-code-codex-antigravity",
    title: "Grokbot for outreach, Claude for code, Codex for everything after",
    excerpt:
      "Four agent tools on one machine, doing four different jobs. Grokbot runs the applications and the outreach, because that work has to continue when I am not at the desk. Claude Code writes the code. Codex debugs, tests, and turns the result into something another person can read. Antigravity I tried and have not found a job for. What sorts them is not which one is smartest.",
    date: "2026-12-16",
    dateLabel: "16 December 2026",
    readingTime: "11 min read",
    tags: ["Agents", "Workflow", "Tooling", "Automation"],
  },
  {
    slug: "introducing-cuesync",
    title: "Introducing CueSync, for sync licensing folks",
    excerpt:
      "Paste the brief exactly as production emailed it and the fields fill themselves in. Search a catalogue by the things that decide a sync rather than by genre. And every track you are shown has already been clearance checked, because a shortlist that looks good and cannot be licensed is worth nothing.",
    date: "2026-12-16",
    dateLabel: "16 December 2026",
    readingTime: "8 min read",
    tags: ["CueSync", "Sync licensing", "Music", "Product"],
  },
  {
    slug: "learning-rust-by-needing-it",
    title: "Learning Rust by needing it at CueSync",
    excerpt:
      "Python for the agent work, Rust for catalogue search, and no tutorial. Why Learn X in Y Minutes is the right resource once you already program, the basics of Rust explained from one real 312 line file, and the benchmark that told me my port was slower than the thing it replaced.",
    date: "2026-12-07",
    dateLabel: "7 December 2026",
    readingTime: "15 min read",
    tags: ["Rust", "Python", "CueSync", "Learning"],
  },
  {
    slug: "an-agent-for-sound-design",
    title: "An agent for sound design at react-native-audio-effects",
    excerpt:
      "Can you make it warmer is the most common sentence in a studio and nobody who says it can define it. Every sound word points at three different mechanisms, and if you pick the wrong one your code does something defensible and wrong. How sound design actually works, and the skill file I wrote so I would stop solving it from scratch.",
    date: "2026-11-09",
    dateLabel: "9 November 2026",
    readingTime: "14 min read",
    tags: ["Sound design", "Audio", "Agents", "DSP"],
  },
  {
    slug: "about-formants",
    title: "About formants, and why every voice has a signature",
    excerpt:
      "You can recognise a friend from one word on a bad phone line. Not from pitch, not from volume. Your voice is a buzzer and a tube, and almost everything that makes it yours is the tube. Why helium works, why speeding up a tape makes a chipmunk, and how to pull the two apart in code.",
    date: "2026-11-08",
    dateLabel: "8 November 2026",
    readingTime: "13 min read",
    tags: ["Audio", "Voice", "DSP", "React Native"],
  },
  {
    slug: "about-different-oscillators",
    title: "About different oscillators, and where you hear them",
    excerpt:
      "Sine, triangle, square, saw, noise. The only difference between them is which harmonics they contain, and that one fact decides which one to use. Plus where you have already heard each of them, from the DX7 to the NES to acid house, and why a perfect sawtooth is impossible on a computer.",
    date: "2026-11-01",
    dateLabel: "1 November 2026",
    readingTime: "12 min read",
    tags: ["Audio", "Synthesis", "DSP", "Sound design"],
  },
  {
    slug: "what-audio-effects-actually-do",
    title: "What audio effects actually do, and what you could build with them",
    excerpt:
      "Reverb, delay, chorus, compression. You have heard all of them thousands of times without knowing the names. Here is what each one is really doing, explained without the studio jargon, plus five things you could build on a phone with them.",
    date: "2026-10-25",
    dateLabel: "25 October 2026",
    readingTime: "11 min read",
    tags: ["Audio", "DSP", "React Native", "App ideas"],
  },
  {
    slug: "sample-search-in-plain-english",
    title: "Finding samples in plain English, and why the model is the easy part",
    excerpt:
      "Splice just shipped an MCP server that lets Claude search their catalog. I was building the same idea into a React Native audio library at the same time, without an API key. The language model turned out to be the least interesting part of it.",
    date: "2026-10-20",
    dateLabel: "20 October 2026",
    readingTime: "9 min read",
    tags: ["React Native", "Audio", "Agents", "Retrieval"],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
