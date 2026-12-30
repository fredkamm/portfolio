import { useState } from "react"
import { ArrowDown, Menu, X } from "lucide-react"
import { navTabs, profile } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"

const iconButton =
  "inline-flex h-8 w-8 items-center justify-center rounded-md border border-blue-300/20 bg-[#0d1b34]/90 text-slate-200 transition hover:border-sky-400/50"
const menuLink =
  "inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-blue-300/20 bg-[#0d1b34]/90 px-2.5 py-2.5 text-xs text-slate-200 transition hover:border-sky-400/50"

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-blue-300/10 bg-[#060d1c]/80 backdrop-blur-md">
      <div id="scroll-progress" className="h-0.5 w-full origin-left bg-gradient-to-r from-blue-500 to-sky-400" />
      <div className="mx-auto grid h-[46px] max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-3 px-6 md:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="truncate font-['Alex_Brush'] text-[26px] leading-none tracking-wide text-slate-100">
            Fred Kamm
          </span>
        </div>
        <p
          data-ide-title
          className="hidden min-w-0 truncate text-center font-mono text-xs text-slate-400 sm:block"
        >
          {profile.handle} · home.tsx
        </p>
        <div className="col-start-3 flex items-center justify-end gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <a className={iconButton} href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a className={iconButton} href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-300/20 bg-[#0d1b34]/90 px-2.5 py-1.5 text-xs text-slate-100 transition hover:border-sky-400/50"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              Résumé
            </a>
          </div>
          <button
            type="button"
            className={`${iconButton} md:hidden`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div className={`bg-[#081226]/70 ${open ? "block" : "hidden"} md:block`}>
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <nav className="relative hidden h-[44px] items-stretch md:flex" aria-label="Sections">
            {navTabs.map((tab, index) => (
              <span key={tab.id} className="flex items-stretch">
                {index > 0 ? <span className="my-3 w-px bg-blue-300/10" aria-hidden="true" /> : null}
                <a
                  data-tab={tab.id}
                  data-ext={tab.file.split(".").pop()}
                  href={`#${tab.id}`}
                  className="flex items-center px-3.5 font-mono text-[12px] text-slate-500 transition hover:text-slate-300"
                >
                  {tab.file}
                </a>
              </span>
            ))}
            <span
              id="tab-indicator"
              className="pointer-events-none absolute left-0 top-0 h-0.5 bg-gradient-to-r from-blue-500 to-sky-400"
            />
          </nav>
          {open ? (
            <nav className="flex flex-col gap-1 py-2 md:hidden" aria-label="Sections">
              {navTabs.map((tab) => (
                <a
                  key={tab.id}
                  data-tab={tab.id}
                  data-ext={tab.file.split(".").pop()}
                  href={`#${tab.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 font-mono text-sm text-slate-400"
                >
                  {tab.file}
                </a>
              ))}
              <div className="mt-1 flex flex-wrap gap-2 border-t border-blue-300/10 pb-1 pt-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className={menuLink}
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className={menuLink}
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a href={profile.resume} download onClick={() => setOpen(false)} className={menuLink}>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  Résumé
                </a>
              </div>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  )
}
