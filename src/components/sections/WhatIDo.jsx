import { Briefcase, Code, Gamepad2, Globe } from "lucide-react"
import { whatIDo } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"

const icons = {
  code: Code,
  game: Gamepad2,
  globe: Globe,
  briefcase: Briefcase,
}

export default function WhatIDo() {
  return (
    <section id="do" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-6">
        <p className="font-mono text-xs text-sky-400">// what-i-do.ts</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">What I do</h2>
      </header>
      <EditorWindow file="what-i-do.ts" badge="4 exports" bodyClassName="p-4 sm:p-6">
        <p className="font-mono text-xs text-slate-500">
          <span className="text-sky-300">export const</span> whatIDo = [
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {whatIDo.map((item) => {
            const Icon = icons[item.icon]
            return (
              <article key={item.fn} className="rounded-lg border border-white/10 bg-well p-4">
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-slate-500">{item.index}</span>
                </div>
                <p className="mt-4 font-mono text-[11px] text-blue-300">fn {item.fn}()</p>
                <h3 className="mt-2 text-base font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </article>
            )
          })}
        </div>
        <p className="mt-4 font-mono text-xs text-slate-500">]</p>
      </EditorWindow>
    </section>
  )
}
