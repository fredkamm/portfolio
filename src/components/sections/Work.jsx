import { Clapperboard, ExternalLink, Globe, MonitorPlay } from "lucide-react"
import { work } from "../../data/portfolioData"
import { GithubIcon } from "../ui/BrandIcons"
import EditorWindow from "../ui/EditorWindow"
import MediaSlot from "../ui/MediaSlot"

const icons = { Clapperboard, MonitorPlay }
const featuredFooterStack = ["React", "Vite", "TypeScript", "Cloudflare Workers"]

function StackPills({ items, sequence = false }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <li
          key={item}
          data-work-pill={sequence ? "" : undefined}
          style={sequence ? { "--p": index } : undefined}
          className="rounded-lg border border-blue-300/15 bg-[#0d1b34] px-3 py-1.5 font-mono text-xs text-slate-200"
        >
          <span className="text-[#5b74a0]">&apos;</span>
          {item}
          <span className="text-[#5b74a0]">&apos;</span>
        </li>
      ))}
    </ul>
  )
}

export default function Work() {
  const { featured, projects, archive } = work

  return (
    <section id="work" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs">
            <span className="italic text-[#5b74a0]">// </span>
            <span className="text-[#c084fc]">&lt;SelectedWork /&gt;</span>
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Selected <span className="text-sky-400">work</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-[#8fa6cc] md:text-right">
          A selection of my web, 3D, game, and automation projects.
        </p>
      </header>

      <div data-work-track>
        <EditorWindow
          data-work-featured
          variant="featured"
          file={featured.file}
          secondary="README.md"
          status="★ featured"
          footer={
            <>
              <span className="inline-flex shrink-0 items-center gap-2">
                <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {featured.label}
              </span>
              <span className="grid w-full grid-cols-[auto_auto] justify-start gap-x-6 gap-y-1.5 border-t border-blue-300/10 pt-2.5 text-[11px] max-[359px]:grid-cols-1 sm:flex sm:flex-wrap sm:gap-x-4 md:w-auto md:gap-x-1.5 md:border-0 md:pt-0 md:text-xs">
                {featuredFooterStack.map((item, index) => (
                  <span key={item} className="whitespace-nowrap">
                    {item}
                    {index < featuredFooterStack.length - 1 ? <span className="hidden md:inline"> ·</span> : null}
                  </span>
                ))}
              </span>
            </>
          }
        >
          <div className="grid grid-cols-1 items-center gap-8 p-6 lg:grid-cols-[1.08fr_0.92fr] lg:p-7">
            <div data-work-preview className="relative overflow-hidden rounded-xl border border-blue-300/15 bg-[#081226]">
              <span data-glare aria-hidden="true" />
              <span data-work-scan aria-hidden="true" />
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-blue-300/10 px-3 py-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="truncate text-center font-mono text-xs text-[#8fa6cc]">{featured.label}</span>
                <span aria-hidden="true" />
              </div>
              <MediaSlot src={featured.image} label={featured.label} alt={featured.title} className="min-h-[300px]" />
            </div>
            <div>
              <p data-work-block style={{ "--i": 0 }} className="font-mono text-[13.5px]">
                <span className="text-[#c084fc]">export const</span> <span className="text-[#7dd3fc]">featured</span>{" "}
                <span className="text-[#93a9cf]">= {"{"}</span>
              </p>
              <h3 data-work-block style={{ "--i": 1 }} className="my-3 text-3xl font-bold text-white">
                {featured.title}
              </h3>
              <p data-work-block style={{ "--i": 2 }} className="font-mono text-[13.5px] leading-7 text-[#86efac]">
                <span className="block italic text-[#5b74a0]">/**</span>
                {featured.description}
                <span className="block italic text-[#5b74a0]">*/</span>
              </p>
              <div data-work-block style={{ "--i": 3 }} className="mt-4">
                <StackPills items={featured.stack} />
              </div>
              <div data-work-block style={{ "--i": 4 }} className="mt-6 flex flex-wrap gap-3">
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-blue-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-4px_rgba(14,165,233,0.45)] transition hover:brightness-110"
                >
                  Live site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={featured.source}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-blue-300/20 bg-[#0d1b34]/90 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-400/40"
                >
                  <GithubIcon className="h-4 w-4" />
                  Source code
                </a>
              </div>
              <p className="mt-5 font-mono text-[13.5px] text-[#93a9cf]">{"};"}</p>
            </div>
          </div>
        </EditorWindow>

        <div data-work-row className="mt-6 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <EditorWindow
              key={project.file}
              data-work-card
              variant="project"
              file={project.file}
              style={{ "--i": index }}
              className="flex h-full flex-col"
              bodyClassName="flex flex-1 flex-col"
              footer={
                <>
                  <span>{project.file}</span>
                  <span>{project.status}</span>
                </>
              }
            >
              <div data-work-shot className="relative mx-3.5 mt-3.5 h-[180px] shrink-0 overflow-hidden rounded-xl">
                <MediaSlot
                  src={project.image}
                  label={project.label}
                  alt={project.title}
                  icon={icons[project.icon]}
                  className="h-full w-full"
                />
                <span data-work-shimmer aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col px-3.5 py-4">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8fa6cc]">{project.description}</p>
                <div className="mt-auto pt-3">
                  <StackPills items={project.stack} sequence />
                </div>
              </div>
            </EditorWindow>
          ))}
        </div>
      </div>

      <div
        data-work-archive
        className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-blue-300/15 bg-[#081226]/90 px-5 py-3.5 font-mono text-xs"
      >
        <p>
          <span className="text-[#5b74a0]">$ </span>
          <span className="font-medium text-slate-200">ls archive/</span>
          {" "}
          <span className="ml-2 text-[#6f86ad]">my earlier projects</span>
        </p>
        <ul className="flex flex-wrap gap-2">
          {archive.map((item, index) => (
            <li
              key={item}
              data-archive-pill
              style={{ "--i": index }}
              className="rounded-md border border-blue-300/15 bg-blue-500/[0.06] px-2.5 py-1 text-[#9fb6dc]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
