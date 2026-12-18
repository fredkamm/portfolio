import { Briefcase, Code, Gamepad2, Globe } from "lucide-react"
import { whatIDo } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"

const icons = {
  code: Code,
  game: Gamepad2,
  globe: Globe,
  briefcase: Briefcase,
}

const motion = [
  { kind: "outer", fanX: 1 },
  { kind: "inner", fanX: 1 },
  { kind: "inner", fanX: -1 },
  { kind: "outer", fanX: -1 },
]

export default function WhatIDo() {
  return (
    <section id="do" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mb-6">
        <p className="font-mono text-xs">
          <span className="italic text-[#5b74a0]">// </span>
          <span className="text-[#c084fc]">what-i-do.ts</span>
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What I <span className="text-sky-400">do</span>
        </h2>
      </header>
      <EditorWindow data-services-window variant="services" file="what-i-do.ts" status="TypeScript">
        <div className="md:grid md:grid-cols-[54px_1fr]">
          <span className="hidden border-r border-blue-300/10 pr-3 pt-6 text-right font-mono text-xs leading-5 text-[#6f86ad] md:block">
            01
          </span>
          <p className="px-5 pt-6 font-mono text-[13px] leading-5 md:px-6">
            <span className="text-[#c084fc]">export const</span> <span className="text-[#7dd3fc]">services</span>{" "}
            <span className="text-[#93a9cf]">= [</span>
          </p>
          <div className="hidden border-r border-blue-300/10 md:block" aria-hidden="true" />
          <div className="my-4 grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
              {whatIDo.map((item, index) => {
                const Icon = icons[item.icon]
                const pose = motion[index]
                return (
                  <article
                    key={item.fn}
                    data-service={pose.kind}
                    style={{ "--fan-x": pose.fanX, "--i": index }}
                    className="relative rounded-[14px] border border-blue-300/15 bg-blue-500/[0.05] p-5 hover:border-sky-400/40 hover:bg-blue-500/[0.09]"
                  >
                    <span className="absolute right-4 top-4 font-mono text-xs text-[#3b5686]">{item.index}</span>
                    <span className="mb-4 inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-blue-300/20 bg-gradient-to-br from-blue-600/35 to-sky-500/20 text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mb-1.5 font-mono text-xs italic text-[#5b74a0]">{item.fn}()</p>
                    <h3 className="text-[19px] font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-slate-400">{item.description}</p>
                  </article>
                )
              })}
            </div>
          <span className="hidden border-r border-blue-300/10 pr-3 pb-6 text-right font-mono text-xs leading-5 text-[#6f86ad] md:block">
            02
          </span>
          <p className="px-5 pb-6 font-mono text-[13px] leading-5 text-[#93a9cf] md:px-6">];</p>
        </div>
      </EditorWindow>
    </section>
  )
}
