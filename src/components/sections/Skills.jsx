import { useState } from "react"
import { Boxes, Cloud, Code, Database, Gamepad2, Wrench } from "lucide-react"
import { skills } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"

const icons = {
  code: Code,
  boxes: Boxes,
  game: Gamepad2,
  cloud: Cloud,
  database: Database,
  wrench: Wrench,
}

export default function Skills() {
  const [active, setActive] = useState(skills[0].file)

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-6">
        <p className="font-mono text-xs text-sky-400">// skills.json</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Skills & technologies
        </h2>
      </header>
      <EditorWindow file="skills.json" secondary="package.json" badge="JSON">
        <div className="flex min-h-[420px]">
          <aside className="hidden w-52 shrink-0 border-r border-white/10 bg-chrome p-3 md:block">
            <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Explorer
            </p>
            <ul className="space-y-1">
              {skills.map((group) => {
                const Icon = icons[group.icon]
                const selected = active === group.file
                return (
                  <li key={group.file}>
                    <button
                      type="button"
                      onClick={() => setActive(group.file)}
                      className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left font-mono text-[11px] transition ${
                        selected ? "bg-blue-500/15 text-sky-200" : "text-slate-400 hover:bg-white/5"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {group.file}
                    </button>
                  </li>
                )
              })}
            </ul>
          </aside>
          <div className="min-w-0 flex-1 p-4 sm:p-6">
            <p className="font-mono text-xs text-slate-500">
              {"{"} <span className="text-sky-300">&quot;skills&quot;</span>: {"{"}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {skills.map((group) => {
                const Icon = icons[group.icon]
                const selected = active === group.file
                return (
                  <article
                    key={group.file}
                    className={`rounded-lg border bg-well p-3 ${
                      selected ? "border-sky-400/50" : "border-white/10"
                    }`}
                  >
                    <div className="mb-3 flex items-center gap-2 font-mono text-xs text-sky-200">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {group.file}
                    </div>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-ink px-2 py-1 font-mono text-[11px] text-slate-200"
                        >
                          <Icon className="h-3 w-3 text-sky-400" aria-hidden="true" />
                          {skill}
                          <span data-install-status className="text-[10px] text-emerald-300/90" />
                        </li>
                      ))}
                    </ul>
                  </article>
                )
              })}
            </div>
            <p className="mt-4 font-mono text-xs text-slate-500">{"} }"}</p>
          </div>
        </div>
      </EditorWindow>
    </section>
  )
}
