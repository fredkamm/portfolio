import { reviews } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"
import MediaSlot from "../ui/MediaSlot"

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-6">
        <p className="font-mono text-xs text-sky-400">// reviews.md</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What other people say
        </h2>
      </header>
      <div data-fan-grid className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <EditorWindow
            key={review.file}
            data-fan
            style={{ "--i": index, "--fan-x": [-1, 0, 1][index], "--fan-y": index === 1 ? -0.4 : 0.45 }}
            file={review.file}
            badge="review"
            bodyClassName="flex h-full flex-col p-4"
          >
            <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">
              <span className="text-sky-400">&ldquo;</span>
              {review.quote}
              <span className="text-sky-400">&rdquo;</span>
            </blockquote>
            <footer className="mt-5 flex items-center gap-3">
              <MediaSlot
                src={review.image}
                label={review.initials}
                alt=""
                className="h-11 w-11 shrink-0 rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-white">{review.name}</p>
                <p className="font-mono text-[11px] text-slate-500">{review.role}</p>
              </div>
            </footer>
          </EditorWindow>
        ))}
      </div>
    </section>
  )
}
