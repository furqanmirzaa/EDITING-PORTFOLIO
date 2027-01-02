import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Play, Scissors } from "lucide-react";
import ProjectPreview from "@/components/ProjectPreview";
import type { FeaturedProject } from "@/components/Portfolio";

const title = "Muhammad Furqan | Video Editor · DaVinci Resolve";
const description = "Remote video editor for creator teams. Watch my talking-head edits, podcast clips and product animations. Available for paid trials and recurring work.";

export const metadata: Metadata = {
  title, description,
  keywords: ["Muhammad Furqan", "DaVinci Resolve", "video editor", "YouTube Shorts", "podcast editing", "motion graphics"],
  openGraph: { title, description, type: "website" },
};

const email = "furqanmirzaig@gmail.com";
const profiles = {
  LinkedIn: "https://www.linkedin.com/in/muhammadfurqan-js/",
  X: "https://x.com/furqanmirzaa",
  Instagram: "https://www.instagram.com/furqanmirzaa_/",
  YouTube: "https://www.youtube.com/@furqanmirzaa",
};

type Cut = FeaturedProject & { note: string };

const feature: Cut = {
  id: "S1unxRx2jJc", title: "Plugins & presets", category: "Motion Graphics",
  note: "Talking-head edit with timed captions and icon callouts.",
};

const work: Cut[] = [
  {
    id: "CjR-jAxopf8", title: "Dopamine explained", category: "Storytelling",
    note: "I cut between the speaker, B-roll and a chart to explain the numbers.",
  },
  {
    id: "d5nhR5kO7VQ", title: "Words in motion", category: "Motion Graphics",
    note: "I used moving type, cutouts and a palette shift to mark a change of idea.",
  },
  {
    id: "eGFSOkq3hII", title: "From prompt to product", category: "SaaS Animation", landscape: true,
    note: "I moved from a wide view of the workspace into the search field to guide the eye through the demo.",
  },
  {
    id: "fWGZmXFbLf0", title: "A productivity app in motion", category: "SaaS Animation", landscape: true,
    note: "I broke the interface into individual panels to show how the pieces work together.",
  },
  {
    id: "IXfRxPlkehU", title: "Fashion in blue", category: "Motion Graphics",
    note: "I framed the subject with animated shapes and photo cutouts.",
  },
  {
    id: "onfSg87omME", title: "The creator scroll", category: "Motion Graphics",
    note: "I mixed textured titles, live footage and social icons in a vertical edit.",
  },
];

function Sample({ cut, lead = false }: { cut: Cut; lead?: boolean }) {
  const shape = lead ? "aspect-[8/5]" : cut.landscape ? "aspect-video" : "aspect-[9/16]";
  return (
    <article className={cut.landscape ? "col-span-2 md:col-span-3" : "min-w-0"}>
      <div className={`group relative overflow-hidden rounded-xl border border-white/10 bg-black ${shape}`}>
        <ProjectPreview project={cut} />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-accent text-black transition group-hover:scale-110">
          <Play size={15} fill="currentColor" />
        </span>
      </div>
      <a className="mt-4 flex items-center justify-between gap-1 font-semibold tracking-tight hover:text-accent md:text-lg"
        href={`https://www.youtube.com/watch?v=${cut.id}`} target="_blank" rel="noopener noreferrer">
        {cut.title}<ArrowUpRight aria-label="Watch on YouTube" className="shrink-0 text-accent" size={18} />
      </a>
      <p className="mt-1 text-sm leading-relaxed text-zinc-400">{cut.note}</p>
    </article>
  );
}

const label = "font-mono text-xs font-medium uppercase tracking-[.16em] text-accent";
const action = "inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:bg-accent-hover";

export default function Home() {
  return (
    <div id="top" className="mx-auto w-full max-w-7xl px-5 sm:px-10 lg:px-14">
      <style>{`
        html, body { cursor: auto }
        a, button { cursor: pointer }
        :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px }
        button:focus-visible { outline-offset: -4px }
        @media(prefers-reduced-motion:reduce) {html {scroll-behavior:auto}}
      `}</style>
      <header className="flex items-center justify-between border-b border-white/15 py-6">
        <a href="#top" className="flex items-center text-lg font-black tracking-tight">
          <Scissors size={20} className="mr-2 text-accent" />FURQAN<span className="text-accent">CUTS</span>
        </a>
        <nav className="flex gap-5 text-sm font-medium sm:gap-8" aria-label="Main">
          <a className="hover:text-accent" href="#work">Work</a>
          <a className="hidden hover:text-accent sm:inline" href="#about">Process</a>
          <a className="hover:text-accent" href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20 lg:gap-16">
          <div>
            <p className={label}>Video editor &nbsp; / &nbsp; DaVinci Resolve</p>
            <h1 className="my-6 text-[clamp(3rem,7.2vw,6.75rem)] font-bold leading-[.94] tracking-[-.065em]">
              Muhammad<br /><span className="gradient-text">Furqan</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-zinc-300">
              I turn interviews, podcasts and raw footage into Shorts and Reels that match your channel’s style.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a className={action} href="#contact">Discuss a paid trial <ArrowUpRight size={17} /></a>
              <a className="inline-flex items-center gap-2 text-sm hover:text-accent" href="#work">More edits <ArrowDown size={15} /></a>
            </div>
          </div>
          <Sample cut={feature} lead />
        </section>
        <section id="work" className="border-t border-white/15 py-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Selected edits</h2>
            <p className="text-sm text-zinc-400">Click a preview to watch the full video.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-5 md:gap-x-5">
            {work.map(cut => <Sample key={cut.id} cut={cut} />)}
          </div>
        </section>
        <section id="about" className="my-8 border-y border-white/15 py-12">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">How I work with your team</h2>
          <div className="grid gap-7 md:grid-cols-3 md:gap-10">
            {[
              ["01 / Reference", "Send a past edit and your brief. I’ll match the pacing, captions and graphics to your channel."],
              ["02 / First cut", "I’ll trim the dialogue, choose supporting shots and send a first cut for your lead editor to review."],
              ["03 / Revisions", "I’ll apply timecoded notes, check the export and carry your feedback into the next edit."],
            ].map(([step, text]) => (
              <div key={step}><h3 className={label}>{step}</h3><p className="mt-3 leading-relaxed text-zinc-300">{text}</p></div>
            ))}
          </div>
        </section>
        <section id="contact" className="py-10 sm:py-16">
          <p className={label}>Remote &nbsp; / &nbsp; Pakistan · UTC+5</p>
          <h2 className="my-5 text-4xl font-bold tracking-tight sm:text-6xl">Need an extra editor?</h2>
          <p className="mb-7 max-w-xl text-lg leading-relaxed text-zinc-300">
            I’m looking for a recurring role alongside a lead editor. Let’s start with one paid short and a round of feedback.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a className={action} href={`mailto:${email}?subject=Video%20editing%20inquiry`}>{email} <ArrowUpRight size={17} /></a>
            <a className="inline-flex items-center gap-2 text-sm hover:text-accent" href={profiles.LinkedIn}>Message me on LinkedIn <ArrowUpRight size={15} /></a>
          </div>
        </section>
      </main>
      <footer className="flex flex-wrap justify-between gap-6 border-t border-white/15 py-8 text-sm text-zinc-400">
        <span>Muhammad Furqan</span>
        <div className="flex flex-wrap gap-5">
          {Object.entries(profiles).map(([name, url]) => <a key={name} className="hover:text-accent" href={url}>{name}</a>)}
        </div>
      </footer>
    </div>
  );
}
