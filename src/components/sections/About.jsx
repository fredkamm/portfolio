import { about, profile } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"
import MediaSlot from "../ui/MediaSlot"

const metaKeys = ["role", "location", "education", "certificate"]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-6">
        <p className="font-mono text-xs text-sky-400">// about.md</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{about.title}</h2>
      </header>
      <EditorWindow file="about.md" secondary={profile.portraitLabel} badge="Markdown">
        <div className="grid lg:grid-cols-[minmax(0,280px)_1fr]">
          <div className="border-b border-white/10 p-4 lg:border-b-0 lg:border-r">
            <MediaSlot
              src={profile.portrait}
              label={profile.portraitLabel}
              alt={profile.name}
              className="aspect-[4/5] min-h-[240px] rounded-lg"
            />
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-4 p-4 sm:p-6">
            {about.paragraphs.map((paragraph, index) => (
              <div key={paragraph} className="contents">
                <span className="font-mono text-xs text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-sm leading-relaxed text-slate-300">{paragraph}</p>
              </div>
            ))}
            <span className="font-mono text-xs text-slate-600">
              {String(about.paragraphs.length + 1).padStart(2, "0")}
            </span>
            <dl className="grid gap-1.5 rounded-lg border border-white/10 bg-well p-3 font-mono text-xs">
              {metaKeys.map((key) => (
                <div key={key} className="grid gap-1 sm:grid-cols-[7.5rem_1fr]">
                  <dt className="text-sky-300">{key}</dt>
                  <dd className="text-slate-300">{about.meta[key]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </EditorWindow>
    </section>
  )
}
