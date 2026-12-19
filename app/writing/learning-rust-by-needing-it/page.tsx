import type { Metadata } from "next";
import Link from "next/link";
import { getPost } from "../../data/posts";
import { postMetadata } from "../../data/metadata";
import JsonLd from "../../components/JsonLd";
import { postGraph } from "../../data/seo";
import { profile } from "../../data/profile";
import ThemeToggle from "../../components/ThemeToggle";
import {
  A,
  Callout,
  Code,
  H2,
  H3,
  LI,
  Lead,
  P,
  Pre,
  UL,
} from "../../components/Prose";

const post = getPost("learning-rust-by-needing-it")!;
const lxiy = "https://learnxinyminutes.com/rust/";

export const metadata: Metadata = postMetadata("learning-rust-by-needing-it");

export default function Page() {
  return (
    <div className="min-h-screen">
      <JsonLd schema={postGraph(post)} />
      <header className="sticky top-0 z-50 border-b border-edge bg-background/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="font-mono text-sm text-foreground hover:text-accent transition-colors"
          >
            prateek<span className="text-accent">.</span>chachra
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/writing"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              ← All writing
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <article className="max-w-2xl mx-auto px-5 sm:px-8 pt-14 pb-20">
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-xs text-faint">
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] mb-5">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-2 py-0.5 rounded border border-edge bg-surface text-faint"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <Lead>
          I have been writing the CueSync backend in two languages, which sounds indecisive until
          you look at what each half of it does. Python is where the agent work goes, because that
          is where the ecosystem is. Rust is where the catalogue search goes, because searching a
          large catalogue should be fast and boringly predictable. Neither of those was the real
          reason I started though. I wanted to learn Rust, and I have never once finished a
          tutorial.
        </Lead>

        <P>
          Something I have come to believe after ten years of this: when you already know how to
          program, learning a language is not starting from zero, and treating it as though it is
          will bore you into quitting by chapter three. I already know what a loop is. I know what
          a struct is, what a map is, what an interface is for. What I did not know was Rust&apos;s
          syntax, its ownership rules, and the way it wants you to solve problems you already know
          how to solve.
        </P>
        <P>
          That is a much smaller gap than a course assumes, and the resource that respects it is the
          one I want to talk about first.
        </P>

        <H2>Learn X in Y Minutes</H2>

        <P>
          <A href={lxiy}>Learn X in Y Minutes</A> is one page per language. Not a chapter list, not
          a video, not an account. One scrollable page that is almost entirely code, with the
          explanation living in the comments.
        </P>
        <P>
          The reason it works is that it refuses to teach you programming. It teaches you the
          language, and it assumes you brought everything else with you. So you scroll, and what
          you are actually doing is pattern matching against what you already know. That is a
          declaration. That is how they do a loop. That is their map. Oh, that is new, slow down
          there. The whole file is maybe twenty minutes, and at the end of it you cannot write
          idiomatic Rust, but you can read it, which is the thing that unblocks you.
        </P>
        <P>
          I use it as a lookup table rather than a course. When I had forgotten how to write a match
          arm for the third time in a day, I did not want a chapter on pattern matching. I wanted to
          see one, in isolation, in under five seconds.
        </P>

        <Callout>
          It is also the honest test of whether you are ready to start building. If that page mostly
          makes sense, stop reading and open an editor. If it does not, the gap is bigger than
          syntax and a course is the right call.
        </Callout>

        <H2>So, Rust</H2>

        <P>
          Here is the version I wish someone had given me on day one, which is shorter than you
          would think. Every example below is lifted from the one real file I wrote, a 312 line
          catalogue scorer, rather than from a toy.
        </P>

        <H3>The whole language comes from one decision</H3>

        <P>
          Most languages solve memory one of two ways. Either a garbage collector cleans up after
          you while you are not looking, which costs you a pause at an unpredictable moment, or you
          free things yourself, which costs you a crash at an unpredictable moment.
        </P>
        <P>
          Rust takes a third option: the compiler works out when every value dies, at compile time,
          and inserts the cleanup. No collector, no manual free. That is the entire pitch, and
          almost everything that feels strange about the language is the price of it. The compiler
          can only do that if it always knows exactly who owns a value, and that is the rule you
          spend your first week arguing with.
        </P>

        <H3>Ownership, and the thing that catches everyone</H3>

        <P>
          Every value has exactly one owner. When the owner goes out of scope, the value is cleaned
          up. Assign it to something else and you have not copied it, you have handed it over, and
          the original is no longer yours to use.
        </P>

        <Pre>{`let tracks: Vec<Track> = serde_json::from_str(&tracks_json)?;

// This does not copy the vector. It gives it away.
Ok(Self { tracks: tracks.into_iter().map(Prepared::new).collect() })

// Using tracks here would not compile. It is not mine any more.`}</Pre>

        <P>
          Coming from TypeScript this is the genuinely new idea, and the error message for it is
          one you will see a lot. In JavaScript, passing an object around just makes more references
          to the same object, and nobody keeps track. Rust keeps track, out loud, and refuses to
          build until the bookkeeping is right.
        </P>
        <P>
          Notice that <Code>into_iter</Code> in there. It means consume this and give me the items
          themselves. There is a sibling called <Code>iter</Code> that means let me look at the
          items without taking them. Choosing between those two is most of what writing Rust feels
          like once you are past the first week.
        </P>

        <H3>Borrowing, which is how you get anything done</H3>

        <P>
          Giving values away constantly would be unbearable, so you can lend one instead. An{" "}
          <Code>&</Code> is a loan. The compiler enforces one rule about loans, and it is worth
          memorising, because it explains most of what it will shout at you:
        </P>

        <UL>
          <LI>
            Any number of readers at the same time, as many <Code>&T</Code> as you like.
          </LI>
          <LI>
            Or exactly one writer, a single <Code>&mut T</Code>, and no readers while it lasts.
          </LI>
        </UL>

        <P>
          Never both. That one rule is why Rust can promise that a data race is a compile error
          rather than a Tuesday afternoon. It is also the rule that makes you restructure code you
          thought was fine, which is annoying for a week and then stops being annoying.
        </P>

        <Pre>{`// &str borrows a string. String owns one.
// So this reads without taking, and returns something new that it owns.
fn norm(s: &str) -> String {
    s.trim().to_lowercase()
}`}</Pre>

        <P>
          That signature is the whole concept in one line, and it is the thing to look for when
          reading unfamiliar Rust. Does this function take my value, or just look at it? The answer
          is always right there in the type.
        </P>

        <H3>Lifetimes, briefly, because they look worse than they are</H3>

        <P>
          Sometimes you hold a loan inside a struct, and then the compiler needs to know that the
          struct cannot outlive the thing it borrowed from. That is what the apostrophe is.
        </P>

        <Pre>{`struct Hit<'a> {
    id: &'a str,
    title: &'a str,
    artist: &'a str,
    score: f64,
    matched: Vec<String>,
}`}</Pre>

        <P>
          Read <Code>&apos;a</Code> as a label, not as mathematics. It says these borrowed strings
          all come from somewhere else, and a <Code>Hit</Code> is only valid while that somewhere
          else is still alive. In my case the hits borrow their title and artist straight out of the
          catalogue, because copying a few thousand strings to build a result I am about to
          serialise anyway would be pure waste. The <Code>matched</Code> field next to them is an
          owned <Code>Vec&lt;String&gt;</Code> because those strings are built fresh per query and
          belong to nobody else.
        </P>
        <P>
          Having both in one struct, borrowed next to owned, is the moment lifetimes stopped feeling
          like bureaucracy to me and started feeling like a description of what is actually going
          on.
        </P>

        <H3>There is no null, and there are no exceptions</H3>

        <P>
          This is my favourite part, and the part I have started to miss in other languages.
        </P>
        <P>
          A value that might be absent is an <Code>Option</Code>. A thing that might have failed is
          a <Code>Result</Code>. Both are ordinary types rather than special language features, and
          because the compiler makes you handle both cases, the whole category of forgetting to is
          gone.
        </P>

        <Pre>{`// A track may have no BPM, and the type says so. You cannot read it by accident.
bpm: Option<f64>,

// Both of these have to be present for the filter to mean anything,
// so unwrap them together or skip.
if let (Some(min), Some(bpm)) = (args.bpm_min, t.bpm) {
    if bpm < min {
        continue;
    }
}`}</Pre>

        <P>
          That second block is also a small lesson in how Rust feels once it clicks. In TypeScript I
          would have written two null checks and a comparison, and a reviewer would have had to
          notice if I got one wrong. Here the shape of the data and the thing I want to do with it
          are the same expression.
        </P>
        <P>
          Failure works the same way, and gets a piece of punctuation of its own:
        </P>

        <Pre>{`let args: SearchArgs = serde_json::from_str(&args_json)
    .map_err(|e| Error::from_reason(format!("invalid search args: {e}")))?;`}</Pre>

        <P>
          The <Code>?</Code> at the end means if this failed, stop here and hand the error back to
          my caller. It is early return for errors, it is one character, and it is the reason Rust
          code that takes errors seriously does not drown in error handling. The{" "}
          <Code>map_err</Code> before it is me turning a parse failure into a message that will make
          sense on the other side of the boundary.
        </P>

        <H3>Enums and match, which are not what you think</H3>

        <P>
          A Rust enum is not a list of names for numbers. Each variant can carry its own data, which
          makes it the same idea as a tagged union in TypeScript, except the compiler will not let
          you forget a case.
        </P>

        <Pre>{`fn territory_ok(&self, want: Option<&str>) -> bool {
    match want {
        None => true,
        Some(w) => {
            let w = norm(w);
            self.territories_lc.iter().any(|have| have == "worldwide" || *have == w)
        }
    }
}`}</Pre>

        <P>
          That reads as: nobody asked for a territory, so everything passes. Otherwise, check it.
          Both arms accounted for, and if I later added a third possibility the compiler would walk
          me to every match that needs updating. That is exhaustiveness, and it is the feature I
          would most like to smuggle into every other language I use.
        </P>

        <H3>Cargo</H3>

        <P>
          One tool. <Code>cargo new</Code>, <Code>cargo build</Code>, <Code>cargo test</Code>,{" "}
          <Code>cargo fmt</Code>, <Code>cargo clippy</Code>. Dependencies are a few lines in{" "}
          <Code>Cargo.toml</Code> and there has never been a second competing way to do it, which
          after a decade of JavaScript tooling feels close to a holiday.
        </P>

        <Pre>{`[profile.release]
lto = true
codegen-units = 1
strip = "symbols"`}</Pre>

        <P>
          Three lines that say optimise across the whole program, do not split the work up in a way
          that costs optimisation, and throw away the debug symbols. I will come back to how much
          good they did me.
        </P>

        <H2>What it actually felt like</H2>

        <P>
          Two things surprised me, and neither was the syntax.
        </P>
        <P>
          The first is that the compiler is not a gate, it is a pair. The errors do not just say no,
          they say no, here is the line, here is why, and here is what you probably meant. I have
          had it correctly guess my intent more often than some code review. The loop of write,
          compile, read the complaint, understand something new is genuinely the fastest way I have
          learned a language, and it happens before anything runs.
        </P>
        <P>
          The second is that <Code>clone</Code> exists and it is fine. When I could not work out how
          to satisfy the borrow checker, I copied the value and moved on, and came back later to do
          it properly once I understood the shape of the problem. The pure approach is to fight
          every battle at the time. The practical approach is to keep momentum, because a
          thing you half understand and finish beats a correct thing you abandoned.
        </P>

        <H2>Now the part I did not expect</H2>

        <P>
          Here is what I actually built. The agent has a tool called <Code>search_catalog</Code>,
          and behind it was a scorer in TypeScript: hard filters first, so an instrumental request
          never sees a song with vocals, then soft scoring, where a mood match is worth three
          points, a genre match two, a keyword one, with a bit extra for landing near the middle of
          a requested tempo range. Sort by score, then by id for ties, take the top eight.
        </P>
        <P>
          Perfectly ordinary code, and it rescans the whole catalogue on every call. So I ported it
          to Rust, with one design idea: build the index once per agent run, with every string
          already lowercased, so a query does no allocation and no case folding per candidate.
        </P>
        <P>
          Then, because a port of something that already works has exactly one hard requirement, I
          made the two provably identical. Not similar. Identical. A differential test generates
          random catalogues and random queries and compares the two implementations byte for byte,
          over 400 pairs, plus hand written cases for the corners that are easy to get wrong.
        </P>
        <P>
          Those corners were the interesting part of the whole exercise, because they are all places
          where Rust is more correct than JavaScript and I needed it to be wrong in exactly the same
          way:
        </P>

        <Pre>{`// Math.round(score * 100) / 100 in JavaScript rounds halves towards
// +Infinity, which is what floor(x + 0.5) does and what Rust's
// round() does not: that rounds half away from zero.
fn round2(v: f64) -> f64 {
    (v * 100.0 + 0.5).floor() / 100.0
}`}</Pre>

        <P>
          There is a second one like it, because JavaScript prints the number 92 as{" "}
          <Code>92</Code> while Rust prints a float as <Code>92.0</Code>, so a label that said{" "}
          <Code>bpm:92</Code> in one would have said <Code>bpm:92.0</Code> in the other. Porting
          something faithfully means porting its bugs and its quirks, and you find them all at the
          same time.
        </P>

        <H2>It was slower</H2>

        <P>
          All of it works. All of it is provably identical. And it is slower than the TypeScript it
          replaced, at every size I measured.
        </P>

        <Pre>{`catalogue     TypeScript      Rust
20              0.03 ms     0.06 ms    1.8x slower
1,000           1.48 ms     2.19 ms    1.5x slower
10,000         15.66 ms    22.62 ms    1.4x slower
100,000       178.91 ms   251.91 ms    1.4x slower

one agent run = six search_catalog calls over the same catalogue`}</Pre>

        <P>
          The cause is my design, not the language, and the number that gives it away is the
          smallest catalogue being the worst ratio. The index is built once per run, which sounded
          clever, but building it means serialising the entire catalogue to JSON and parsing it on
          the other side, once per run. That costs more than the six scans it saves.
        </P>

        <Callout>
          V8 running a tight loop over objects that are already sitting in its own heap is hard to
          beat when the alternative has to pay for the data to cross a boundary first. The scan was
          never the expensive part. Getting the data to the scanner was.
        </Callout>

        <P>
          So the native path is switched off. <Code>SEARCH_IMPL</Code> defaults to{" "}
          <Code>typescript</Code>, and the Rust sits there built, tested and unused, with a note in
          the README explaining why and what would have to change: the index has to outlive a single
          run, built per worker process and invalidated on the same signal that already invalidates
          the catalogue cache, or stop going through JSON entirely.
        </P>
        <P>
          I could have left that out of the repository and nobody would have known. I wrote the
          table into the README instead, because a benchmark that contradicts you is worth more than
          one that agrees, and because the next person to have this idea should get my result for
          free.
        </P>

        <H2>Would I do it again</H2>

        <P>
          Yes, and not as a consolation. The thing I wanted was to learn Rust properly, and that
          happened. Ownership, borrowing, lifetimes in a real struct, Option and Result in anger,
          matching exhaustively, a release profile I actually had a reason to tune. I know the
          language now in a way no tutorial was going to give me, because every one of those came up
          as a problem I had to solve rather than a section I had to read.
        </P>
        <P>
          What I also got, which I did not expect, was a much better understanding of my own system.
          I had assumed the scan was the bottleneck. It was not. I would not have found that out by
          reasoning about it from a chair, and I would not have found it out by writing a faster
          scan in the same language either, because the boundary was invisible until something had
          to cross it.
        </P>
        <P>
          If you want to learn a language this way, the shape that worked for me was: pick a piece
          of your own system small enough to finish and real enough to matter, keep the original as
          the reference implementation, make the new one provably identical rather than roughly
          equivalent, and only then measure. The first three steps are where the learning is. The
          fourth tells you whether to ship it, and you have to be willing to hear no.
        </P>
        <P>
          CueSync has become my excuse to learn a pile of things I would not otherwise have touched.
          This one just happened to teach me something about the project as well as about Rust.
        </P>

        <div className="mt-14 pt-8 border-t border-edge">
          <p className="text-sm text-muted mb-4">
            The scorer is <Code>packages/search-rs</Code>, the differential test is next to it, and{" "}
            <Code>npm run bench</Code> reproduces the table if you want to watch me be wrong in your
            own terminal.
          </p>
          <div className="flex flex-wrap gap-3">
            <A href={lxiy}>Learn X in Y Minutes</A>
            <span className="text-faint">·</span>
            <A href={profile.links.github}>More of my work</A>
          </div>
        </div>
      </article>
    </div>
  );
}
