import type { Metadata } from "next";
import Link from "next/link";
import { getPost } from "../../data/posts";
import { postMetadata } from "../../data/metadata";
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

const post = getPost("grokbot-claude-code-codex-antigravity")!;
const jobAgent = "https://github.com/prateekchachra/job-application-agent";

export const metadata: Metadata = postMetadata("grokbot-claude-code-codex-antigravity");

export default function Page() {
  return (
    <div className="min-h-screen">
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
          I have four of these open on one machine, which sounds like indecision and started out as
          exactly that. What happened instead is that they sorted themselves. Each one ended up with
          a job it is genuinely better at, and the thing that decided which job went where turned out
          to have almost nothing to do with which model is smartest.
        </Lead>

        <P>
          So this is not a benchmark post. I have no scores for you. It is a description of what is
          actually running on my desk on a normal Tuesday, why each piece of work landed where it
          landed, and the one question I now ask before handing anything to any of them.
        </P>

        <H2>The question is not which one is smartest</H2>

        <P>
          The question is what a mistake costs and who notices it.
        </P>
        <P>
          When one of these writes bad code, I find out almost immediately. A test fails, the thing
          does not compile, or I read the diff and it is obviously wrong. The whole mistake is sitting
          in one place, it is visible, and one git command removes it. The cost of being wrong is a
          few minutes.
        </P>
        <P>
          When one of these sends a bad email, there is no diff and no undo. The mistake has left the
          building and arrived in the inbox of somebody whose opinion of me I actually care about. A
          music supervisor who gets an obvious mail merge does not reply with a correction. They just
          never reply, and you do not find out that is what happened.
        </P>
        <P>
          Those two things are not the same kind of work and they should not go to the same tool for
          the same reasons. Cheap to check means you can let something move fast and judge it purely
          on how good it is. Expensive to undo means the tool matters less than what you can put in
          front of it.
        </P>

        <Callout>
          That is the whole sorting rule, and everything below is just me applying it. Code is cheap
          to check, so it goes to whichever agent is best at code. Anything that reaches another human
          is expensive to undo, so it goes to whichever one I can wrap in a hard stop.
        </Callout>

        <H2>Grokbot, for the work that has to keep going</H2>

        <P>
          Grokbot does my job applications and the email around them, the outreach for Laurex and{" "}
          <Link
            href="/writing/introducing-cuesync"
            className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
          >
            CueSync
          </Link>
          , and it keeps a couple of sales bots running more or less all the time.
        </P>
        <P>
          The reason it gets that work is its shape. You build named agents rather than sessions, and
          each one has its own machine in the cloud with a browser, a file store and a terminal. You
          connect real accounts to it, mail included. You can show it how to do something once and it
          keeps the recipe. And the important part: it is still going when my laptop is shut.
        </P>
        <P>
          None of that is about being clever. It is about being awake. Outreach is not a hard problem,
          it is a boring one, and it fails for exactly one reason, which is that a human being gets
          tired of doing it on day nine. A pitch list does not die of being worked badly. It dies of
          not being worked. Pointing the smartest available model at my catalogue for twenty minutes
          would do nothing for me. Something mediocre that does the same unglamorous pass every
          morning for six weeks changes the outcome completely.
        </P>
        <P>
          So the thing I want from this category is persistence, and persistence is the thing that
          makes it dangerous.
        </P>

        <H3>Which is why I wrote the brakes first</H3>

        <P>
          Before any of this went to an agent I had already built the same workflows as plain Python,
          and the useful part of that was never the automation. It was the limits.
        </P>
        <P>
          My sync licensing agent pitches five finished songs to supervisors. Its config has a block
          that looks like this, and every one of these is enforced in code rather than weighed as a
          preference:
        </P>

        <Pre>{`limits:
  max_sends_per_day: 12
  contact_cooldown_days: 45       # don't pitch the same person inside this
  followups_per_pitch: 2          # two nudges, then stop
  followup_after_days: 10
  quiet_list_after_unanswered: 3  # then stop proposing them`}</Pre>

        <P>
          If you ask that program for twenty sends in a day it sends twelve and tells you why. It is
          not a suggestion it takes into account. It is a ceiling it cannot get above.
        </P>
        <P>
          There is a second one I like more. Every draft comes out structurally complete, with the
          song description, the rights sentence, the Disco link and the opt out line all written by
          code. The opening sentence is left as a visible <Code>[HOOK NEEDED]</Code> marker, and the
          outbox refuses to approve any draft while that marker is still in it.
        </P>
        <P>
          The effect is that the thing structurally cannot send a mail merge. Not because it has been
          told not to, which is the kind of instruction that survives right up until it does not, but
          because the only path to sending runs through a sentence that a human had to write. The code
          owns every factual claim in the email. I own the one line that decides whether it gets read.
        </P>
        <P>
          The <A href={jobAgent}>job application agent</A>, which is the one of these that is
          public, has the same spine. Eleven modules, sixty
          six company boards, a scoring pass, and then it stops. It drafts, and it never submits and
          never emails. That is written into the README as a design constraint rather than a
          disclaimer, because the moment it becomes a disclaimer somebody turns it off.
        </P>

        <Callout>
          The caps are not safety theatre bolted on afterwards. They are the reason the thing can be
          left running unattended at all. An agent with no ceiling is not an agent you trust more. It
          is one you have to sit and watch, which defeats the entire point of having it.
        </Callout>

        <H2>Claude Code, for the code</H2>

        <P>
          All of the actual building. The audio library, the CueSync backend, Laurex, and this blog,
          including the page metadata that was quietly wrong on all seven previous posts until
          somebody actually looked at a share preview.
        </P>
        <P>
          It gets that work because it lives where the code lives. It reads the repository, edits
          files in place, runs the command, reads the failure and goes again. That loop is the entire
          product. Everything else is decoration. An assistant that suggests a change I then have to
          apply myself is helping with the typing, which was never the slow part.
        </P>
        <P>
          The thing that actually changed how much I get out of it was not a model release. It was
          realising I was explaining the same project specific thing at the start of every session.
        </P>
        <P>
          In the audio library, someone asking to make a sound warmer could mean three completely
          different mechanisms, and if you pick the wrong one your code does something defensible and
          wrong. I was re explaining that distinction constantly. So I wrote it down once as a skill
          file: what each word in that vocabulary points at, which parameter it moves, and in which
          direction. That file is now the most valuable thing in the repository that is not code, and
          I wrote a{" "}
          <Link
            href="/writing/an-agent-for-sound-design"
            className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
          >
            whole post about it
          </Link>
          .
        </P>
        <P>
          The general version: the win is not a better model, it is writing down the thing you keep
          saying out loud. Every project has four or five of those. They are invisible to you because
          you have internalised them, and they are invisible to the agent because nobody wrote them
          anywhere.
        </P>
        <P>
          The honest limit is that it will also tell me something is fixed with total confidence when
          it is not. Which brings me to the next one.
        </P>

        <H2>Codex, for debugging, tests, and anything someone else reads</H2>

        <P>
          Two jobs here that look unrelated and are not.
        </P>

        <H3>A second opinion that has not already made up its mind</H3>

        <P>
          When I am stuck on a bug, the problem is usually not that I lack information. It is that I
          decided what was wrong forty minutes ago and everything I have done since has been in
          service of that theory. An agent that has been in the session with me has the same problem,
          because it has been agreeing with me the whole time.
        </P>
        <P>
          Handing the bug to Codex cold is useful for exactly that reason. It has not watched me build
          the theory, so it has nothing invested in it. Half the time it says something I had already
          ruled out, and occasionally the reason I ruled it out turns out to have been wrong.
        </P>
        <P>
          I got taught this properly by a benchmark rather than by a bug. I rewrote the CueSync
          catalogue scorer in Rust, certain the scan was the bottleneck. It was not. The cost was at
          the boundary where data crossed into the new code, and the Rust version came out slower than
          the thing it replaced. I would never have found that by reasoning about it from a chair, and
          I would not have found it with a faster scan in the same language either. Something outside
          my head had to measure it. A second agent on a bug is the cheap version of the same trick.
        </P>
        <P>
          Tests land in the same bucket. Writing tests for your own code means writing tests for the
          cases you already thought about, which are by definition the cases you handled.
        </P>

        <H3>The part that has to be presentable</H3>

        <P>
          The other half is everything that has to be read or watched by a person: presentations,
          video, and taking a pile of true but shapeless information and putting it in an order that
          survives contact with somebody who has not been living inside the project.
        </P>
        <P>
          This is a genuinely different job from writing code and I think people underrate how
          different. Code has a compiler and a test suite whose entire function is to tell you when
          you are wrong. A deck has nothing. A deck can be completely accurate and still fail, because
          the third slide assumed something the audience learns on slide nine. There is no error
          message for that, which is precisely why it is worth handing to something whose only
          relationship to the material is reading it in order.
        </P>

        <H2>Antigravity</H2>

        <P>
          I tried it. It has not stuck, and I want to be straight about why, because the reason is not
          that it is bad.
        </P>
        <P>
          It is Google&apos;s agent first platform, and the idea underneath it is a real one: rather
          than putting an agent inside your editor, put the tools inside the agent. It ships as a
          desktop app, an IDE and a CLI, and the piece people talk about is the Agent Manager, which
          is a control surface for running several agents at once and supervising them instead of
          typing.
        </P>
        <P>
          That is a reasonable bet about where this is going. The problem for me is purely that the
          slot it wants is occupied. The job it would do is the job Claude Code already does, in a
          repository where I already know how the agent behaves, and the cost of switching is not the
          download. It is a month of relearning what to trust it with. For parallel work I already
          have somewhere to put it.
        </P>
        <P>
          So this is not a verdict on the tool. It is a verdict on there being no empty slot, which is
          a much more boring finding and probably the real reason most good tools do not get adopted.
          I will look again when one of my jobs changes shape, because an agent first surface is
          obviously going to matter at some point. It just did not matter this month.
        </P>

        <H2>How I would actually pick</H2>

        <P>
          If you are standing in front of these trying to choose, I would ignore the benchmarks and
          ask three things about the work itself.
        </P>

        <UL>
          <LI>
            <strong>Does it have to continue while you are asleep?</strong> If yes you need
            persistence, connected accounts and scheduling, and that is a different product category
            from a coding agent. Also, write your stop conditions before you switch it on, not after
            the first bad week.
          </LI>
          <LI>
            <strong>Can you see a mistake and undo it?</strong> Code can. Tests, diffs and version
            control exist so that being wrong is survivable, so here you can let the thing move fast
            and pick purely on capability.
          </LI>
          <LI>
            <strong>Is anyone reading the output besides you?</strong> Then arrangement matters more
            than correctness, and arrangement is a separate skill that the strongest coding tool is
            not automatically best at.
          </LI>
        </UL>

        <P>
          And one rule sitting underneath all three, which I would keep even if every one of these
          tools got twice as good tomorrow: never let the thing that decides be the same thing that
          sends.
        </P>
        <P>
          That is not caution about models. It is the same separation any system that touches the
          outside world needs. My Python agents enforce it with a marker that cannot be approved away
          and a daily ceiling that cannot be argued with. Whatever you build it with, something in the
          chain has to be unable to proceed without you, and it has to be unable rather than
          unwilling.
        </P>
        <P>
          Four tools, four jobs, and the only one I had to think hard about was the one with an outbox
          attached.
        </P>

        <div className="mt-14 pt-8 border-t border-edge">
          <p className="text-sm text-muted mb-4">
            The job application agent is public if you would rather read the brakes than take my word
            for them. The limits live in <Code>config.yaml</Code> and the rule that it drafts but never
            submits is in the README, under the heading that calls it a design constraint.
          </p>
          <div className="flex flex-wrap gap-3">
            <A href={jobAgent}>Job application agent</A>
            <span className="text-faint">·</span>
            <A href={profile.links.github}>More of my work</A>
          </div>
        </div>
      </article>
    </div>
  );
}
