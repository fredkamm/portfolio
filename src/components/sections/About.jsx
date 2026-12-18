import { about, profile } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"
import MediaSlot from "../ui/MediaSlot"

const metaKeys = ["role", "location", "education", "certificate"]

export default function About() {
  const [firstParagraph, secondParagraph] = about.paragraphs
  const firstCount = firstParagraph.split(" ").length

  return (
    <section id="about" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mb-6">
        <p className="font-mono text-xs text-[#c084fc]"># about.md</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Hi, I’m <span className="text-sky-400">Fred Kamm</span>
        </h2>
      </header>
      <EditorWindow
        data-about-window
        variant="about"
        file="about.md"
        secondary={profile.portraitLabel}
        status="Markdown"
      >
        <div className="grid lg:grid-cols-[minmax(280px,0.86fr)_1.14fr]">
          <div className="flex min-h-[440px] flex-col border-b border-blue-300/10 lg:border-b-0 lg:border-r">
            <div className="flex h-[38px] shrink-0 items-center justify-between border-b border-blue-300/10 px-4 font-mono text-xs text-[#6f86ad]">
              <span>PREVIEW</span>
              <span>{profile.portraitLabel}</span>
            </div>
            <div className="relative min-h-[440px] flex-1 overflow-hidden">
              <div data-about-portrait className="absolute inset-x-0 -top-4 bottom-[-16px]">
                <MediaSlot
                  src={profile.portrait}
                  label={profile.portraitLabel}
                  alt={profile.name}
                  className="h-full min-h-[440px] w-full"
                />
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-[54px_1fr] py-8 pr-8"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent 53px, rgba(147,169,207,0.22) 53px, rgba(147,169,207,0.22) 54px, transparent 54px)",
            }}
          >
            <span
              data-about-gutter
              style={{ "--n": 0, "--g0": 0, "--g1": 0.1 }}
              className="pr-3 pt-0.5 text-right font-mono text-xs text-[#6f86ad]"
            >
              01
            </span>
            <p className="pb-5 pl-5 font-mono text-sm text-[#c084fc]"># Hi, I'm Fred Kamm</p>

            <span data-about-gutter style={{ "--n": 1 }} className="pr-3 pt-0.5 text-right font-mono text-xs text-[#6f86ad]">
              02
            </span>
            <p data-about-line="2" className="pb-5 pl-5 text-[15px] leading-7 text-slate-300">
              <Words text={firstParagraph} start={0} />
            </p>

            <span data-about-gutter style={{ "--n": 2 }} className="pr-3 pt-0.5 text-right font-mono text-xs text-[#6f86ad]">
              03
            </span>
            <p data-about-line="3" className="pl-5 text-[15px] leading-7 text-slate-300">
              <Words text={secondParagraph} start={firstCount} />
            </p>

            <span
              data-about-gutter
              style={{ "--n": 3 }}
              className="mt-6 pr-3 pt-5 text-right font-mono text-xs text-[#6f86ad]"
            >
              04
            </span>
            <div className="mt-6 space-y-2 border-t border-blue-300/10 pl-5 pt-5 font-mono text-[13px] leading-6">
              {metaKeys.map((key, index) => (
                <p key={key} data-about-meta style={{ "--i": index }}>
                  <span className="text-[#c084fc]">{key}</span>
                  <span className="text-[#93a9cf]">: </span>
                  <span className="text-[#86efac]">&quot;{about.meta[key]}&quot;</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </EditorWindow>
    </section>
  )
}

function Words({ text, start }) {
  const words = text.split(" ")
  return words.map((word, index) => (
    <span key={`${word}-${index}`}>
      <span data-about-word style={{ "--w": start + index }}>
        {word}
      </span>
      {index < words.length - 1 ? " " : null}
    </span>
  ))
}
