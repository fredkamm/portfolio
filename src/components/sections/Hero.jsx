import { MapPin } from "lucide-react"
import { profile, stackMarquee } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"
import EditorWindow from "../ui/EditorWindow"
import MediaSlot from "../ui/MediaSlot"

const lines = ["01", "02", "03", "04", "05", "06", "07"]

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ")
  const loop = [...stackMarquee, ...stackMarquee]

  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:pt-32">
      <EditorWindow file="home.tsx" secondary="fred.ts" status="portfolio">
        <div className="grid lg:grid-cols-2">
          <div className="border-b border-white/10 p-4 sm:p-6 lg:border-b-0 lg:border-r">
            <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3">
              <span className="pt-0.5 font-mono text-xs text-slate-600">{lines[0]}</span>
              <p className="font-mono text-xs text-slate-500">// Welcome to my portfolio</p>

              <span className="pt-1 font-mono text-xs text-slate-600">{lines[1]}</span>
              <p>
                <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-sky-300">
                  {profile.role}
                </span>
              </p>

              <span className="pt-2 font-mono text-xs text-slate-600">{lines[2]}</span>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {first}{" "}
                <span className="bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent">
                  {rest.join(" ")}
                </span>
              </h1>

              <span className="font-mono text-xs text-slate-600">{lines[3]}</span>
              <p className="text-lg text-slate-200 sm:text-xl">{profile.headline}</p>

              <span className="font-mono text-xs text-slate-600">{lines[4]}</span>
              <p className="max-w-xl text-sm leading-relaxed text-slate-400">{profile.lead}</p>

              <span className="pt-1 font-mono text-xs text-slate-600">{lines[5]}</span>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#work"
                  className="rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-400"
                >
                  View my work
                </a>
                <a
                  href="#contact"
                  className="rounded-md border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400/50"
                >
                  Get in touch
                </a>
              </div>

              <span className="pt-1 font-mono text-xs text-slate-600">{lines[6]}</span>
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:text-sky-300"
                >
                  <GithubIcon />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:text-sky-300"
                >
                  <LinkedinIcon />
                </a>
                <a href={`mailto:${profile.email}`} className="font-mono text-xs text-slate-400 hover:text-sky-300">
                  {profile.email}
                </a>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Preview · {profile.portraitLabel}
            </p>
            <div className="relative">
              <MediaSlot
                src={profile.portrait}
                label={profile.portraitLabel}
                alt={profile.name}
                className="aspect-[4/5] min-h-[280px] rounded-lg"
              />
              <div className="absolute left-3 top-3 flex max-w-[70%] items-center gap-1.5 rounded-lg border border-white/10 bg-ink/70 px-2.5 py-1.5 text-xs text-slate-100 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                {profile.location}
              </div>
              <a
                href="https://fantasystatnerds.com"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3 right-3 max-w-[85%] rounded-lg border border-white/10 bg-ink/70 px-2.5 py-1.5 text-xs leading-snug text-slate-100 backdrop-blur transition hover:border-sky-400/40"
              >
                Fantasy Stat Nerds — Live at fantasystatnerds.com
              </a>
            </div>
          </div>
        </div>
      </EditorWindow>

      <div className="mt-5 flex overflow-hidden rounded-lg border border-white/10 bg-panel">
        <span className="shrink-0 border-r border-white/10 px-3 py-2.5 font-mono text-xs text-sky-400">
          // stack
        </span>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="animate-marquee flex w-max gap-8 py-2.5 pr-8">
            {loop.map((item, index) => (
              <span key={`${item}-${index}`} className="font-mono text-xs text-slate-400">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
