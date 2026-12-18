import { ArrowUp } from "lucide-react"
import { navTabs, profile } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-chrome">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-mono text-sm tracking-wide text-white">Fred Kamm</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">{profile.bio}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Navigate</p>
          <ul className="mt-3 space-y-1.5">
            {navTabs.map((tab) => (
              <li key={tab.id}>
                <a href={`#${tab.id}`} className="font-mono text-sm text-slate-300 hover:text-sky-300">
                  {tab.file}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Connect</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-sky-300">
                <GithubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-sky-300">
                <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="text-slate-300 hover:text-sky-300">
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Get in Touch</p>
          <a href="#contact" className="mt-3 inline-block text-sm text-slate-300 hover:text-sky-300">
            {profile.email}
          </a>
          <button
            type="button"
            onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-sm text-slate-200 transition hover:border-sky-400/40"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 Fred Kamm. All rights reserved.</p>
          <a href={profile.site} className="hover:text-sky-300">
            {profile.siteLabel}
          </a>
        </div>
      </div>
    </footer>
  )
}
