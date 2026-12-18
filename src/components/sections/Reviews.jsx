import { reviews } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs">
            <span className="italic text-[#5b74a0]">// </span>
            <span className="text-[#c084fc]">reviews.md</span>
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            What other <span className="text-sky-400">people say</span>
          </h2>
        </div>
        <p className="text-sm text-[#8fa6cc]">What people have said about working with me.</p>
      </header>
      <div data-review-grid className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
        {reviews.map((review, index) => (
          <EditorWindow
            key={review.file}
            data-review-card
            variant="review"
            file={review.file}
            style={{ "--i": index }}
            bodyClassName="flex flex-1 flex-col p-6"
            footer={
              <>
                <span>{review.file}</span>
                <span>review {String(index + 1).padStart(2, "0")}</span>
              </>
            }
          >
            <p className="font-mono text-xs italic text-[#5b74a0]">// What people have said</p>
            <p data-review-mark className="mb-3 mt-2 text-4xl font-bold leading-none text-blue-500" aria-hidden="true">
              “
            </p>
            <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">{review.quote}</blockquote>
            <footer data-review-person className="mt-5 flex items-center gap-3 border-t border-blue-300/10 pt-4">
              {review.image ? (
                <img src={review.image} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-300/20 bg-[#0a162d] font-mono text-xs text-sky-200">
                  {review.initials}
                </span>
              )}
              <div>
                <p className="text-sm font-medium text-white">{review.name}</p>
                <p className="font-mono text-[11px] text-[#8fa6cc]">{review.role}</p>
              </div>
            </footer>
          </EditorWindow>
        ))}
      </div>
    </section>
  )
}
