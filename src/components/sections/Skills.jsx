import { useState } from "react"
import {
  Bot,
  Box,
  BrickWall,
  Bug,
  Building2,
  MessageSquare,
  MonitorCog,
  Network,
  Radar,
  Share2,
  ShieldCheck,
  Terminal,
} from "lucide-react"
import { skills } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"

const lucideIcons = {
  Bot,
  Box,
  BrickWall,
  Bug,
  Building2,
  MessageSquare,
  MonitorCog,
  Network,
  Radar,
  Share2,
  ShieldCheck,
  Terminal,
}

function selectSkill(file) {
  document.querySelectorAll("[data-skill-file], [data-skill-card]").forEach((node) => {
    const match = node.dataset.skillFile === file || node.dataset.skillCard === file
    node.dataset.active = match ? "true" : "false"
  })
}

function SkillLogo({ skill }) {
  const [failed, setFailed] = useState(false)
  const Icon = lucideIcons[skill.lucide]

  return (
    <figure className="flex flex-col items-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/15 bg-[#0a162d] p-2.5">
        {Icon ? (
          <Icon className="h-full w-full text-sky-400" aria-hidden="true" />
        ) : failed ? (
          <span className="text-center font-mono text-[9px] leading-tight text-sky-200">{skill.name}</span>
        ) : (
          <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}.svg`}
            alt=""
            className={`h-full w-full object-contain ${skill.light ? "brightness-0 invert" : ""}`}
            onError={() => setFailed(true)}
          />
        )}
      </span>
      <figcaption className="mt-1.5 text-center text-xs text-[#9fb6dc]">{skill.name}</figcaption>
    </figure>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs">
            <span className="italic text-[#5b74a0]">// </span>
            <span className="text-[#c084fc]">skills.json</span>
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Skills & <span className="text-sky-400">technologies</span>
          </h2>
        </div>
        <p className="text-sm text-[#8fa6cc]">The languages, platforms, and tools I work with.</p>
      </header>
      <EditorWindow
        data-skills-window
        variant="skills"
        file="skills.json"
        secondary="package.json"
        status="JSON"
        footer={
          <>
            <span>
              <span className="mr-1.5 text-sky-400">{"{}"}</span>
              skills.json
            </span>
            <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
              <span data-skills-status>{`$ npm install ./skills: 0/${skills.length} packages`}</span>
              <span>UTF-8 · JSON</span>
            </span>
          </>
        }
      >
        <div className="flex">
          <aside className="hidden w-[190px] shrink-0 border-r border-blue-300/10 py-4 md:block">
            <p className="px-4 font-mono text-[11px] tracking-[0.14em] text-[#5b74a0]">EXPLORER</p>
            <p className="mt-3 flex items-center gap-1.5 px-4 font-mono text-xs text-[#c9d8f2]">
              <span aria-hidden="true">▾</span>
              skills/
            </p>
            <ul className="mt-1">
              {skills.map((group) => (
                <li key={group.file}>
                  <button
                    type="button"
                    data-skill-file={group.file}
                    onClick={() => selectSkill(group.file)}
                    className="flex w-full items-center gap-2 py-1.5 pl-8 pr-3 text-left font-mono text-[11px] text-[#9fb6dc] transition hover:bg-white/5"
                  >
                    <span className="text-sky-400" aria-hidden="true">
                      {"{}"}
                    </span>
                    {group.file}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
          <div className="min-w-0 flex-1 md:grid md:grid-cols-[54px_1fr]">
            <span className="hidden border-r border-blue-300/10 pr-3 pt-6 text-right font-mono text-xs leading-5 text-[#6f86ad] md:block">
              01
            </span>
            <p className="px-5 pt-6 font-mono text-[13px] leading-5 md:px-6">
              <span className="text-[#93a9cf]">{"{ "}</span>
              <span className="text-[#7dd3fc]">&quot;skills&quot;</span>
              <span className="text-[#93a9cf]">: {"{"}</span>
            </p>
            <span className="hidden border-r border-blue-300/10 pr-3 pt-4 text-right font-mono text-xs text-[#6f86ad] md:block">
              02
            </span>
            <div className="my-4 grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-6 lg:grid-cols-3">
              {skills.map((group) => (
                <article
                  key={group.file}
                  data-skill-card={group.file}
                  data-install-status="queued"
                  className="rounded-[14px] border border-blue-300/15 bg-blue-500/[0.05] p-4"
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                    <p>
                      <span className="italic text-[#5b74a0]">// </span>
                      <span className="tracking-[0.14em] text-[#8fa6cc]">{group.label}</span>
                    </p>
                    <span data-install-readout className="shrink-0 text-[10px] text-[#6f86ad]">
                      queued
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                    {group.skills.map((skill) => (
                      <SkillLogo key={skill.name} skill={skill} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <span className="hidden border-r border-blue-300/10 pr-3 pb-6 text-right font-mono text-xs leading-5 text-[#6f86ad] md:block">
              03
            </span>
            <p className="px-5 pb-6 font-mono text-[13px] leading-5 text-[#93a9cf] md:px-6">{"} }"}</p>
          </div>
        </div>
      </EditorWindow>
    </section>
  )
}
