import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPost } from "../../data/posts";
import ThemeToggle from "../../components/ThemeToggle";
import {
  A,
  Callout,
  Figure,
  H2,
  LI,
  Lead,
  P,
  UL,
} from "../../components/Prose";

const post = getPost("introducing-cuesync")!;
const repo = "https://github.com/prateekchachra/CueSync";
const linkedin = "https://www.linkedin.com/in/prateekchachra";

export const metadata: Metadata = {
  title: post.title,
  description: post.excerpt,
  openGraph: {
    type: "article",
    title: post.title,
    description: post.excerpt,
    publishedTime: post.date,
  },
};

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
          I am a musician and a developer, which means I have been on both ends of a sync brief and
          found both ends annoying. So I built CueSync. It is a tool for running briefs and
          catalogues, and the one thing it refuses to do is show you a track you cannot actually
          license.
        </Lead>

        <P>
          If you place music for a living, you already know the shape of the problem. A brief
          arrives as an email from production. It is a paragraph of prose with a tempo, a mood, a
          budget and a date buried in it. Then you retype that paragraph into a form, or into
          several forms, or into a spreadsheet. Then you search, badly, because most catalogues let
          you filter by genre and little else. Then you find three lovely options and discover at
          the very end that one has a cowriter nobody can reach, one is exclusive somewhere you
          need, and one has no ISRC.
        </P>
        <P>
          Every step of that is someone else&apos;s admin landing on your desk. Here is what I did
          about it.
        </P>

        <H2>Paste the email. That is the whole first step.</H2>

        <P>
          You do not fill in a form. You paste the brief exactly as production sent it, and CueSync
          reads it and fills the fields in for you.
        </P>

        <Figure caption="Paste the brief as it arrived. Eleven fields filled, all of them still editable.">
          <Image
            src="/cuesync/web-paste-brief.jpg"
            alt="The new brief screen, with a pasted email above the fields it filled in"
            width={800}
            height={562}
            className="rounded-xl border border-edge w-full h-auto"
          />
        </Figure>

        <P>
          The brief in that screenshot says &ldquo;she walks out of the hospital at dawn, no
          dialogue over it. Melancholic but hopeful, quite intimate. Around 70 bpm, folk or indie is
          fine, vocals welcome.&rdquo; CueSync took eleven fields out of that, including turning
          &ldquo;around 70 bpm&rdquo; into a range of 60 to 80 rather than pretending the writer
          meant exactly 70.
        </P>
        <P>
          Two things I was firm about. It tells you how many fields it filled, so you know what to
          glance over, and every single one stays editable. It is doing the typing, not making the
          decisions. Nothing is posted until you press the button.
        </P>

        <H2>Search that behaves like search</H2>

        <P>
          The catalogue is every release a musician has marked as open to sync. You can filter it
          properly, and the filters carry their counts.
        </P>

        <Figure caption="Facets with counts, so you never click into an empty result.">
          <Image
            src="/cuesync/web-catalogue.jpg"
            alt="The catalogue, with filter chips for rights, tempo, mood and genre, each showing a count"
            width={800}
            height={562}
            className="rounded-xl border border-edge w-full h-auto"
          />
        </Figure>

        <P>
          Instrumental, one stop, stems available, tempo bands, mood, genre, and the number next to
          each one tells you what is behind it before you click. Rows show tempo, key, duration,
          whether it is one stop, whether stems exist, and the price range, so you are comparing
          licensable facts rather than album art. There is a player on every row.
        </P>

        <H2>The part that actually matters</H2>

        <Callout>
          Every track CueSync puts in front of you has been through a clearance check first. Splits
          that total 100%, a one stop claim that holds up, territory, exclusivity, missing ISRCs. A
          shortlist that looks good and cannot be licensed is worth nothing.
        </Callout>

        <P>
          This is the whole reason the thing exists. Taste is the easy part of your job and you do
          not need software for it. The expensive part is the fortnight you lose to a track that was
          never going to clear, and that is a data problem, which is the kind of problem a computer
          is good at.
        </P>
        <P>
          So the checks run before you ever see the track, not after you have fallen in love with
          it.
        </P>

        <H2>What a track looks like</H2>

        <Figure caption="Ready to clear, a price range, and the stems you can solo one at a time.">
          <Image
            src="/cuesync/web-track.jpg"
            alt="A track page showing clearance status, price range and a four layer stem player"
            width={800}
            height={562}
            className="rounded-xl border border-edge w-full h-auto"
          />
        </Figure>

        <P>
          Clearance status at the top, in plain words. A price range. Then the stems, four layers in
          this case, each one soloable and mutable, because &ldquo;would this work without the
          vocal&rdquo; is a question you should be able to answer in four seconds rather than by
          emailing someone.
        </P>
        <P>
          Underneath there is a short note from the artist on how the track was made, including
          whether anything was machine generated and what was played by a person. Several of you
          now have to answer that question for legal before a placement goes through, so it is
          declared upfront rather than discovered later.
        </P>
        <P>
          You will also find a line on that page admitting that the stem player starts the layers
          together but is not frame accurate, so a long listen may drift slightly. It is good enough
          to judge an arrangement and I would rather say so than let you find out.
        </P>

        <H2>Or just describe the scene</H2>

        <P>
          If you would rather not filter anything, there is an assistant that asks what you are
          scoring and works from there.
        </P>

        <Figure caption="It starts by asking what the music is for, because that decides the licence shape.">
          <Image
            src="/cuesync/mobile-agent.png"
            alt="The sync agent on a phone, asking whether you are scoring a film scene, TV episode, trailer, advert or game"
            width={414}
            height={900}
            className="rounded-xl border border-edge mx-auto w-auto max-h-[560px]"
          />
        </Figure>

        <P>
          Film scene, TV episode, trailer, advert, game. That is not decoration, it changes what it
          looks for. A trailer wants builds and a big ending, a game needs loops and stems, an
          advert is usually the one with the territory problem. You describe the scene, it comes
          back with options, and every option has been through the same clearance check as
          everything else.
        </P>

        <H2>Where the music comes from</H2>

        <P>
          On the other side of CueSync are the musicians, and I built that half with the same
          scepticism.
        </P>

        <UL>
          <LI>
            Only verified musicians can answer your briefs. Everyone in there is a working,
            sync ready artist, with a portfolio showing past placements and one stop status.
          </LI>
          <LI>
            Submissions arrive anonymously. You see an alias, never a name, until you have decided
            on the music. It keeps the shortlist about the track.
          </LI>
          <LI>
            They can send their DISCO links straight through the platform, so nothing changes about
            how they already work.
          </LI>
          <LI>
            The metadata they keep is the metadata that decides a sync: splits, one stop status,
            territories, how it was made, whether stems exist. Not just genre tags.
          </LI>
        </UL>

        <P>
          It works on a phone and in a browser, because half of this job happens on a laptop and the
          other half happens while you are somewhere else.
        </P>

        <H2>Have a look</H2>

        <P>
          CueSync is on GitHub if you want to poke at it, and I am happy to walk anyone through it
          properly. Fifteen minutes, free, no deck. If you place music and any part of the first
          few paragraphs sounded like your week, I would genuinely like to hear whether this fixes
          it or misses.
        </P>
        <P>
          I would also rather hear it is wrong now than build another six months in the wrong
          direction.
        </P>

        <div className="mt-14 pt-8 border-t border-edge">
          <p className="text-sm text-muted mb-4">
            Built in Madrid by one person who writes both the code and the music.
          </p>
          <div className="flex flex-wrap gap-3">
            <A href={repo}>CueSync on GitHub</A>
            <span className="text-faint">·</span>
            <A href={linkedin}>Message me on LinkedIn</A>
          </div>
        </div>
      </article>
    </div>
  );
}
