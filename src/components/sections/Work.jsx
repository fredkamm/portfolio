import { ExternalLink } from "lucide-react"
import { work } from "../../data/portfolioData"
import { GithubIcon } from "../ui/BrandIcons"
import EditorWindow from "../ui/EditorWindow"
import MediaSlot from "../ui/MediaSlot"

function StackPills({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-white/10 bg-ink px-2 py-0.5 font-mono text-[10px] text-slate-300"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Work() {
  const { featured, projects, archive } = work

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-6">
        <p className="font-mono text-xs text-sky-400">{"// <SelectedWork />"}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Selected work</h2>
      </header>

      <div data-work-track className="space-y-4">
        <EditorWindow file={featured.file} badge="featured" className="w-full">
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-white/10 p-4 lg:border-b-0 lg:border-r">
              <div data-work-preview className="relative overflow-hidden rounded-lg border border-white/10 bg-well">
                <span data-glare aria-hidden="true" />
                <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="truncate font-mono text-[10px] text-slate-500">{featured.label}</span>
                </div>
                <MediaSlot
                  src={featured.image}
                  label={featured.label}
                  alt={featured.title}
                  className="aspect-video min-h-[180px]"
                />
              </div>
            </div>
            <div className="space-y-4 p-4 sm:p-5">
              <p className="font-mono text-xs text-slate-500">
                <span className="text-sky-300">export const</span> featured = {"{"}
              </p>
              <h3 className="text-2xl font-semibold text-white">{featured.title}</h3>
              <p className="font-mono text-xs leading-relaxed text-slate-400">
                <span className="text-slate-500">/** </span>
                {featured.description}
                <span className="text-slate-500"> */</span>
              </p>
              <StackPills items={featured.stack} />
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-blue-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Live site
                </a>
                <a
                  href={featured.source}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 text-sm text-slate-200 transition hover:border-sky-400/50"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Source code
                </a>
              </div>
              <p className="font-mono text-xs text-slate-500">{"}"}</p>
            </div>
          </div>
        </EditorWindow>

        <div data-fan-grid className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {projects.map((project, index) => (
          <EditorWindow
            key={project.file}
            data-fan
            style={{ "--i": index, "--fan-x": [-1, 0, 1][index], "--fan-y": 0.6 }}
            file={project.file}
            badge={project.status}
            className="w-full min-w-0"
          >
            <MediaSlot
              src={project.image}
              label={project.label}
              alt={project.title}
              className="aspect-video"
            />
            <div className="space-y-3 p-4">
              <h3 className="text-base font-medium text-white">{project.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{project.description}</p>
              <StackPills items={project.stack} />
            </div>
          </EditorWindow>
        ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-well px-4 py-3 font-mono text-xs text-slate-400">
        <p className="text-sky-300">$ ls archive/</p>
        <p className="mt-2 whitespace-nowrap">{archive.join("   ")}</p>
      </div>
    </section>
  )
}
