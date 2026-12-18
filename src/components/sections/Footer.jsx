import { ArrowUp, Mail } from "lucide-react"
import { profile } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"

const navigate = [
  ["home", "Home"],
  ["about", "About"],
  ["do", "What I do"],
  ["work", "Work"],
  ["skills", "Skills"],
  ["reviews", "Reviews"],
  ["contact", "Contact"],
]

const iconLink =
  "inline-flex h-9 w-9 items-center justify-center rounded-md border border-blue-300/20 text-slate-300 transition hover:border-sky-400/40 hover:text-sky-300"

export default function Footer() {
  return (
    <footer className="border-t border-blue-300/10">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 pb-8 pt-14 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        <div>
          <p className="font-['Alex_Brush'] text-[28px] leading-none text-slate-100">Fred Kamm</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
            Full-stack web apps, 3D visuals & games in Blender and Unreal Engine 5, client websites, and IT consulting.
          </p>
          <p className="mt-3 font-mono text-xs text-[#6f86ad]">{profile.role}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#5b74a0]">NAVIGATE</p>
          <ul className="mt-3 space-y-1.5">
            {navigate.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-sm text-slate-300 hover:text-sky-300">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#5b74a0]">CONNECT</p>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-sky-300">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-sky-300">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-sky-300">
                Email
              </a>
            </li>
            <li>
              <a href={profile.resume} className="hover:text-sky-300">
                Download résumé
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#5b74a0]">GET IN TOUCH</p>
          <a href={`mailto:${profile.email}`} className="mt-3 block text-sm text-slate-200 hover:text-sky-300">
            {profile.email}
          </a>
          <p className="mt-1 text-sm text-[#8fa6cc]">Bucks County, Pennsylvania</p>
          <div className="mt-4 flex gap-2">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconLink}>
              <GithubIcon className="h-4 w-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconLink}>
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconLink}>
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-blue-300/20 px-3 py-1.5 text-sm text-slate-200 transition hover:border-sky-400/40"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 border-t border-blue-300/10 px-6 py-6 text-xs text-[#6f86ad] sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>© 2026 Fred Kamm. All rights reserved.</p>
        <a href={profile.site} className="hover:text-sky-300">
          {profile.siteLabel}
        </a>
      </div>
    </footer>
  )
}
