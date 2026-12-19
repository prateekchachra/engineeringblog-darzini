import type { Metadata } from "next";
import Image from "next/image";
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
  Figure,
  H2,
  H3,
  LI,
  Lead,
  P,
  Pre,
  UL,
} from "../../components/Prose";

const post = getPost("comparing-the-different-ais")!;
const jobAgent = "https://github.com/prateekchachra/job-application-agent";
const audioRepo = "https://github.com/prateekchachra/react-native-audio-effects";
const audioNpm = "https://www.npmjs.com/package/react-native-audio-effects";
const grok = "https://grok.com";
const codexRepo = "https://github.com/openai/codex";
const claudeCode = "https://claude.com/claude-code";
const antigravity = "https://antigravity.google/";

export const metadata: Metadata = postMetadata("comparing-the-different-ais");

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
          I use four of these every day. <A href={grok}>Grokbot</A> sends my job applications and my
          sales email. <A href={claudeCode}>Claude Code</A> writes the code.{" "}
          <A href={codexRepo}>Codex</A> finds the bugs and makes anything that other people have to
          look at. <A href={antigravity}>Antigravity</A> I tried for a couple of weeks and then
          stopped opening.
        </Lead>

        <P>
          I have never once picked one of these because of a benchmark. What I actually go by is a
          lot dumber than that. How bad is it if this gets it wrong, and will I even find out.
        </P>

        <H2>Why that is the question</H2>

        <P>
          If one of these writes bad code I know within a minute. A test goes red, or I read the diff
          and it is obvious nonsense, and one git command puts it back.
        </P>
        <P>
          If one of these sends a bad email, it is gone. A music supervisor who gets an obvious mail
          merge does not write back to tell me. They just never write back, and I never find out why.
        </P>
        <P>
          Same four tools, completely different stakes. So the code goes to whichever one writes the
          best code and I let it run. Anything that leaves the house goes to whichever one I can put
          a lock in front of.
        </P>

        <H2>Grokbot</H2>

        <P>
          Grokbot does my job applications and the email around them, the sales outreach for Laurex
          and{" "}
          <Link
            href="/writing/introducing-cuesync"
            className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
          >
            CueSync
          </Link>
          , and a couple of bots that just run all day.
        </P>
        <P>
          It is built for that in a way the other three are not. You set up named bots instead of
          chat sessions. Each one gets its own machine in the cloud with a browser, files and a
          terminal. You plug your real accounts into it, mail included. You show it how to do
          something once and it remembers. And it keeps going while my laptop is shut.
        </P>

        <Figure caption="CueSync, one of the two things those bots are out there selling.">
          <Image
            src="/cuesync/web-paste-brief.jpg"
            alt="The CueSync brief screen, with a pasted email above the fields it filled in"
            width={800}
            height={562}
            className="rounded-xl border border-edge w-full h-auto"
          />
        </Figure>

        <P>
          Outreach is not hard work. It is boring work, and it fails on about day nine, when I cannot
          face doing it again. The cleverest model in the world doing twenty excellent minutes is
          worth less to me than something average doing the same dull pass every morning for six
          weeks.
        </P>
        <P>Which is also why it is the one I am careful with.</P>

        <H3>I wrote the limits before I wrote the automation</H3>

        <P>
          I built all of these flows in plain Python first, and the part worth keeping was never the
          automation. It was the limits.
        </P>
        <P>
          My sync licensing agent pitches five finished songs to music supervisors. Its config has
          this in it:
        </P>

        <Pre>{`limits:
  max_sends_per_day: 12
  contact_cooldown_days: 45       # don't pitch the same person inside this
  followups_per_pitch: 2          # two nudges, then stop
  followup_after_days: 10
  quiet_list_after_unanswered: 3  # then stop proposing them`}</Pre>

        <P>
          Those are hard limits in the code. Ask it for twenty sends in a day and it sends twelve and
          tells you why.
        </P>
        <P>The better one is in the drafts. Here is the actual template for a cold pitch:</P>

        <Pre>{`Subject: {subject}

{greeting}

{hook}

{songs_block}

{rights_line}

{signoff}
{artist}{website_line}

{optout}`}</Pre>

        <P>
          Everything in there is filled in by code. The song block, the rights line, the opt out
          line, all of it comes out of the catalogue file, where a song cannot even be pitched until
          its writer shares add up to exactly 100. The one piece a model writes is{" "}
          <Code>{"{hook}"}</Code>, one true sentence about that supervisor&apos;s own work. Until
          somebody fills it in, the draft carries a visible{" "}
          <Code>[HOOK NEEDED - one true sentence about their work]</Code> marker, and{" "}
          <Code>outbox.py</Code> refuses to approve any draft while that marker is still there.
        </P>
        <P>
          So it cannot send a mail merge. Not because I asked it nicely, but because the only way out
          of the program runs through a sentence a human had to write.
        </P>
        <P>
          The <A href={jobAgent}>job application agent</A> is the one of these that is public, and it
          works the same way. Eleven modules, sixty six company boards, a score out of six, then it
          stops. It drafts, and it never submits and it never emails anybody.
        </P>

        <Callout>
          Those limits are the reason I can leave any of it running. Something with no ceiling is not
          something you trust more. It is something you have to sit and watch, and at that point you
          may as well have done the work yourself.
        </Callout>

        <H2>Claude Code</H2>

        <P>
          All the building. <A href={audioRepo}>react-native-audio-effects</A>, which is{" "}
          <A href={audioNpm}>on npm</A>, the CueSync backend, Laurex, and this blog.
        </P>

        <Figure caption="The example app in react-native-audio-effects, playing B3 D4 F4 on a sawtooth.">
          <Image
            src="/audio-effects/example-app.png"
            alt="The example app showing an ADSR envelope, an oscilloscope trace, a keyboard with three notes held, and a row of effects to add"
            width={349}
            height={760}
            className="rounded-xl border border-edge mx-auto h-auto w-[280px] sm:w-[320px]"
          />
        </Figure>

        <P>
          It gets that work because it sits in the repository. It reads the files, edits them, runs
          the command, reads what broke and goes again. Anything that only suggests a change for me
          to paste in is helping with the typing, and typing was never the slow part.
        </P>
        <P>
          The biggest jump I got out of it had nothing to do with a new model. I noticed I was
          explaining the same handful of things at the start of every single session.
        </P>
        <P>
          In that audio library, make it warmer can mean three different things to the code. Roll the
          top off with the filter, push the low mids up, or add the kind of harmonic distortion that
          a tape machine would. Pick the wrong one and you get something that looks reasonable and is
          wrong. I was explaining that over and over, so I wrote it down once, in a file: what each
          of those words points at, which parameter it moves, which direction. There is a{" "}
          <Link
            href="/writing/an-agent-for-sound-design"
            className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
          >
            whole post about that one
          </Link>
          .
        </P>
        <P>
          Every project has four or five of those. You stop noticing them because you already know
          them, and nobody has ever written them down anywhere.
        </P>
        <P>
          It will also tell me something is fixed when it is not, perfectly confidently. Which is why
          I keep a second one around.
        </P>

        <H3>And yes, it writes these too</H3>

        <P>
          Including this one. I talk, it drafts, and then I tell it the title makes no sense and the
          whole thing reads like a machine wrote it, which is usually both true and its fault. Then
          we go again.
        </P>
        <P>
          The draft of this article before the one you are reading used the phrase control surface in
          it, unironically, and ended about nine paragraphs in a row on a little one line summary of
          themselves. I am leaving that here because it is the honest version of what using these
          tools is like. They are fast and they are confident, and left alone they will quietly make
          everything sound like everything else.
        </P>

        <H2>Codex</H2>

        <P>Two jobs. Debugging and tests, and then anything that has to be presentable.</P>

        <H3>A second opinion that has not been agreeing with me all afternoon</H3>

        <P>
          When I am stuck on a bug the problem is usually not that I am missing information. It is
          that I decided what was wrong half an hour ago and have been quietly proving it ever since.
          Whatever has been in the session with me has exactly the same problem, because it has been
          nodding along the whole time.
        </P>
        <P>
          Codex has not watched me build the theory. Most of the time it suggests something I had
          already ruled out. Every so often the reason I ruled it out turns out to be wrong, and that
          is the whole value of it.
        </P>
        <P>
          I learned this from a benchmark rather than a bug. I rewrote the CueSync catalogue search in
          Rust, certain the scan was the slow part. It was not. The cost was at the boundary where
          the data crossed into the new code, and the Rust version came out slower than the thing it
          replaced. I wrote that up{" "}
          <Link
            href="/writing/learning-rust-by-needing-it"
            className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
          >
            with the table in it
          </Link>
          , because a benchmark that disagrees with you is worth more than one that does not.
        </P>
        <P>
          Tests have the same problem. Writing tests for your own code means testing the cases you
          already thought about, which are the ones you already handled.
        </P>

        <H3>The part other people see</H3>

        <P>
          Presentations, video, and taking a pile of true but shapeless information and putting it in
          an order that works for somebody who has not been living inside the project for three
          months.
        </P>
        <P>
          That is a different skill from writing code and much harder to check. Code has a compiler
          and a test suite whose whole job is to tell you that you got it wrong. A deck has nothing.
          It can be completely accurate and still lose the room, because slide three assumed
          something they do not learn until slide nine.
        </P>

        <H2>Antigravity</H2>

        <P>I tried it for a couple of weeks and stopped. Not because it is bad.</P>
        <P>
          It is <A href={antigravity}>Google&apos;s</A>, and the idea behind it is a fair one.
          Instead of putting the AI inside your editor, put the tools inside the AI. It comes as a
          desktop app, an editor and a command line tool, and the part everyone talks about is the
          Agent Manager, where you start several of them at once and supervise instead of typing.
        </P>
        <P>
          My problem with it is just that the job it would do is already taken. Claude Code does that
          job in repositories where I know what it gets right and what it does not, and switching is
          not a download. It is a month of learning all of that again.
        </P>
        <P>
          So that is not a judgement on the tool. There was no gap for it. I will look again when
          something about my week changes.
        </P>

        <H2>How I would choose</H2>

        <P>Three questions, none of them about benchmarks.</P>

        <UL>
          <LI>
            <strong>Does the work have to carry on while I am asleep?</strong> Then I need the one
            with its own machine, its own mailbox and a schedule. And I need to write the stop
            conditions before I switch it on, rather than after the first bad week.
          </LI>
          <LI>
            <strong>Can I see a mistake and undo it?</strong> With code I can, so there I pick on
            quality alone and let it move fast.
          </LI>
          <LI>
            <strong>Is anyone except me going to read the result?</strong> Then the order it is in
            matters more than whether every single fact is right, and that is not the same skill.
          </LI>
        </UL>

        <P>
          And one rule underneath all three, which I would keep even if all four of these got twice
          as good tomorrow. Whatever decides should never be the thing that sends. In my own code
          that is a marker nobody can approve away and a daily cap nobody can argue with. However you
          build it, something in the chain has to be incapable of carrying on without you.
        </P>

        <div className="mt-14 pt-8 border-t border-edge">
          <p className="text-sm text-muted mb-4">
            The job application agent is public if you would rather read the limits than take my word
            for them. They live in <Code>config.yaml</Code>, and the rule that it drafts but never
            submits is in the README.
          </p>
          <div className="flex flex-wrap gap-3">
            <A href={jobAgent}>Job application agent</A>
            <span className="text-faint">·</span>
            <A href={audioRepo}>react-native-audio-effects</A>
            <span className="text-faint">·</span>
            <A href={profile.links.github}>More of my work</A>
          </div>
        </div>
      </article>
    </div>
  );
}
