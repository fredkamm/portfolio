import { ArrowRight, Mail, MapPin, Radio } from "lucide-react"
import { profile, stackMarquee } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"
import EditorWindow from "../ui/EditorWindow"
import HeroAvatar from "../ui/HeroAvatar"

const source = [
  "// Welcome to my portfolio",
  "<Pill>...</Pill>",
  "<h1>Fred Kamm</h1>",
  "<p>{headline}</p>",
  "<p>{lead}</p>",
  "<Button>View my work</Button>",
  "<Socials />",
]

const highlights = ["Full-stack web apps", "3D visuals, and video games"]

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ")
  const loop = [0, 1, 2].flatMap((copy) => stackMarquee.map((item) => ({ copy, item })))
  const headline = profile.headline.split(new RegExp(`(${highlights.join("|")})`, "g"))

  return (
    <div data-hero-track>
      <div data-hero-stage>
        <section id="home" className="w-full pt-28">
          <div className="mx-auto max-w-[1200px] px-6 pb-16 md:px-10">
            <EditorWindow
              data-hero-window
              variant="hero"
              file="home.tsx"
              secondary="fred.ts"
              status={
                <span className="inline-grid">
                  <span data-phase="compile" className="col-start-1 row-start-1">
                    compiling...
                  </span>
                  <span data-phase="ready" className="col-start-1 row-start-1">
                    portfolio
                  </span>
                </span>
              }
            >
              <div className="grid items-stretch lg:grid-cols-[1.12fr_0.88fr]">
                <div data-compile-pane className="border-b border-white/10 py-8 pl-6 pr-8 lg:border-b-0 lg:border-r">
                  <div className="grid gap-y-3.5">
                    <CompileRow index={0} code={source[0]}>
                      <p className="font-mono text-xs italic text-slate-500">// Welcome to my portfolio</p>
                    </CompileRow>
                    <CompileRow index={1} code={source[1]}>
                      <p>
                        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[12px] leading-snug text-sky-200">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_2px_rgba(56,189,248,0.75)]" />
                          {profile.role}
                        </span>
                      </p>
                    </CompileRow>
                    <CompileRow index={2} code={source[2]}>
                      <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[74px]">
                        {first}{" "}
                        <span className="bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent">
                          {rest.join(" ")}
                        </span>
                      </h1>
                    </CompileRow>
                    <CompileRow index={3} code={source[3]}>
                      <p className="max-w-xl text-[24px] font-semibold leading-snug text-white lg:text-[28px]">
                        {headline.map((part, index) =>
                          highlights.includes(part) ? (
                            <span key={index} className="text-sky-400">
                              {part}
                            </span>
                          ) : (
                            <span key={index}>{part}</span>
                          ),
                        )}
                      </p>
                    </CompileRow>
                    <CompileRow index={4} code={source[4]}>
                      <p className="max-w-xl text-[17px] leading-relaxed text-slate-400">{profile.lead}</p>
                    </CompileRow>
                    <CompileRow index={5} code={source[5]}>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href="#work"
                          className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-blue-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-4px_rgba(14,165,233,0.45)] transition hover:brightness-110"
                        >
                          View my work
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 rounded-[10px] border border-blue-300/20 bg-[#0d1b34]/90 px-5 py-3 text-sm font-medium text-slate-100 transition hover:border-sky-400/40"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Get in touch
                        </a>
                      </div>
                    </CompileRow>
                    <CompileRow index={6} code={source[6]}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-500">Find me on</span>
                        <a
                          href={profile.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:text-sky-300"
                        >
                          <GithubIcon />
                        </a>
                        <a
                          href={profile.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="LinkedIn"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:text-sky-300"
                        >
                          <LinkedinIcon />
                        </a>
                        <a
                          href={`mailto:${profile.email}`}
                          aria-label="Email"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:text-sky-300"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </CompileRow>
                  </div>
                </div>

                <div className="flex min-h-0 flex-col">
                  <div className="flex h-[38px] items-center justify-between border-b border-white/10 px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    <span>Preview</span>
                    <span>{profile.portraitLabel}</span>
                  </div>
                  <div
                    className="flex-1 p-[22px]"
                    style={{
                      backgroundImage: "radial-gradient(rgba(120,170,255,0.14) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    <div data-hero-portrait className="relative mx-auto aspect-square w-full max-w-[460px]">
                      <div className="absolute inset-0 overflow-hidden rounded-2xl border border-sky-400/15 bg-[#060d1c] shadow-[0_0_48px_rgba(56,189,248,0.18)]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.16),transparent_62%)]"
                        />
                        <HeroAvatar />
                      </div>
                      <div
                        data-chip="loc"
                        className="absolute left-3 top-3 z-10 flex max-w-[16rem] items-center gap-2.5 rounded-xl border border-blue-300/20 bg-[#081226]/85 px-3.5 py-2.5 text-slate-100 shadow-editor backdrop-blur-md"
                      >
                        <span className="inline-flex rounded-lg bg-blue-500/20 p-2 text-sky-400">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="leading-tight">
                          <span className="block text-sm font-medium">{profile.location}</span>
                          <span className="block text-[11px] text-slate-400">Pennsylvania</span>
                        </span>
                      </div>
                      <a
                        data-chip="live"
                        href="https://fantasystatnerds.com"
                        target="_blank"
                        rel="noreferrer"
                        className="absolute bottom-3 right-3 z-10 flex max-w-[18rem] items-center gap-2.5 rounded-xl border border-blue-300/20 bg-[#081226]/85 px-3.5 py-2.5 text-slate-100 shadow-editor backdrop-blur-md transition hover:border-sky-400/40"
                      >
                        <span className="inline-flex rounded-lg bg-blue-500/20 p-2 text-sky-400">
                          <Radio className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="leading-tight">
                          <span className="block text-sm font-medium">Fantasy Stat Nerds</span>
                          <span className="block text-[11px] text-slate-400">Live at fantasystatnerds.com</span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </EditorWindow>
          </div>

          <div
            data-marquee-strip
            className="relative h-[52px] w-full overflow-hidden border-y border-blue-300/10 bg-[#081226]/90"
          >
            <div data-marquee data-copies="3" className="flex h-full w-max items-center">
              {loop.map(({ copy, item }) => (
                <span
                  key={`${copy}-${item}`}
                  aria-hidden={copy > 0 || undefined}
                  className="flex items-center gap-10 whitespace-nowrap px-5 font-mono text-[15px] text-slate-300 md:text-[16px]"
                >
                  <span className="text-sky-400">◆</span>
                  {item}
                </span>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center">
              <span className="flex h-full items-center bg-[#081226] pl-6 pr-4 font-mono text-[15px] text-sky-400 md:text-[16px]">
                // stack
              </span>
              <span className="h-full w-16 bg-gradient-to-r from-[#081226] to-transparent" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#081226] to-transparent" />
          </div>
        </section>
      </div>
    </div>
  )
}

function CompileRow({ index, code, children }) {
  return (
    <div data-compile-row style={{ "--i": index }} className="grid grid-cols-[54px_1fr] items-start">
      <span className="pr-3 pt-1 text-right font-mono text-[12px] text-slate-600">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative min-w-0">
        <div data-compile-src className="font-mono text-[11px] leading-5 text-sky-200/90" aria-hidden="true">
          {code}
          {index === 0 ? <i data-cursor /> : null}
        </div>
        <div data-compile-out>{children}</div>
        <span data-compile-scan aria-hidden="true" />
      </div>
    </div>
  )
}
