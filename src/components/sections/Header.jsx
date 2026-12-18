import { useEffect, useRef, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { navTabs, profile } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"

const iconLink =
  "inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/5 hover:text-sky-300"

export default function Header() {
  const tabsRef = useRef(null)
  const [active, setActive] = useState(navTabs[0].id)
  const [open, setOpen] = useState(false)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const activeFile = navTabs.find((tab) => tab.id === active)?.file ?? navTabs[0].file

  useEffect(() => {
    const onScroll = () => {
      const line = window.scrollY + 120
      let current = navTabs[0].id
      for (const tab of navTabs) {
        const el = document.getElementById(tab.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= line) current = tab.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const measure = () => {
      const row = tabsRef.current
      const el = row?.querySelector(`[data-tab="${active}"]`)
      if (!row || !el) return
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [active, open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div id="scroll-progress" className="h-0.5 w-0 bg-gradient-to-r from-blue-500 to-sky-400" />
      <div className="flex h-12 items-center gap-3 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="truncate font-mono text-xs tracking-wide text-slate-200">Fred Kamm</span>
        </div>
        <p className="hidden min-w-0 flex-1 truncate text-center font-mono text-xs text-slate-400 sm:block">
          {profile.handle} — {activeFile}
        </p>
        <div className="ml-auto flex items-center gap-1.5">
          <a className={iconLink} href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a className={iconLink} href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-500 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Résumé
          </a>
          <button
            type="button"
            className={`${iconLink} md:hidden`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div className="border-t border-white/5 px-2">
        <nav ref={tabsRef} className="relative hidden h-10 items-end gap-0.5 md:flex" aria-label="Sections">
          {navTabs.map((tab) => (
            <a
              key={tab.id}
              data-tab={tab.id}
              href={`#${tab.id}`}
              aria-current={active === tab.id ? "true" : undefined}
              className={`px-2.5 py-2 font-mono text-xs transition ${
                active === tab.id ? "text-sky-200" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.file}
            </a>
          ))}
          <span
            id="tab-indicator"
            className="pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400 transition-all duration-300"
            style={{ left: indicator.left, width: indicator.width }}
          />
        </nav>
        {open ? (
          <nav className="flex flex-col gap-1 py-2 md:hidden" aria-label="Sections">
            {navTabs.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2 font-mono text-sm ${
                  active === tab.id ? "bg-white/5 text-sky-200" : "text-slate-400"
                }`}
              >
                {tab.file}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  )
}
