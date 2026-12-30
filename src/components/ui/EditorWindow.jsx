export default function EditorWindow({
  file,
  secondary,
  badge,
  status,
  variant,
  footer,
  className = "",
  bodyClassName = "",
  children,
  ...rest
}) {
  const hero = variant === "hero"
  const about = variant === "about"
  const services = variant === "services"
  const featured = variant === "featured"
  const project = variant === "project"
  const review = variant === "review"
  const skills = variant === "skills"
  const contact = variant === "contact"
  const compact = project || review
  const chrome = hero || about || services || featured || skills || contact
  const mark = about || review ? "#" : skills ? "{}" : "</>"
  const shell = featured
    ? "rounded-[20px] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9),0_0_0_8px_rgba(59,130,246,0.04),0_0_90px_-30px_rgba(37,99,235,0.48)]"
    : contact
      ? "rounded-[20px] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9),0_0_0_8px_rgba(59,130,246,0.04),0_0_70px_-24px_rgba(37,99,235,0.42)]"
    : compact
      ? "rounded-[16px] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.8)]"
      : chrome
        ? "rounded-[20px] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9),0_0_0_8px_rgba(59,130,246,0.04)]"
        : "rounded-xl shadow-editor"

  return (
    <article
      {...rest}
      className={`editor-window border border-blue-300/15 bg-panel ${review ? "flex h-full flex-col overflow-visible" : "overflow-hidden"} ${shell} ${className}`}
    >
      <header
        className={`flex items-center gap-3 border-b border-white/10 bg-chrome ${
          compact ? "h-[40px] px-3" : chrome ? "h-[48px] px-4" : "px-3 py-2"
        }`}
      >
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        {chrome || compact ? (
          <>
            <span className="inline-flex min-w-0 items-center whitespace-nowrap rounded-[9px] border border-blue-300/20 bg-blue-500/15 px-2.5 py-1 font-mono text-[11px] text-slate-100">
              <span className="mr-1.5 shrink-0 text-sky-400">{mark}</span>
              <span className="truncate">{file}</span>
            </span>
            {secondary ? (
              <span className="hidden whitespace-nowrap font-mono text-[11px] text-[#6f86ad] sm:inline">{secondary}</span>
            ) : null}
            {compact ? null : (
              <span className="ml-auto inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-[11px] text-slate-300">
                <span
                  data-ready-dot={contact ? "" : undefined}
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    featured
                      ? "bg-[#38bdf8] shadow-[0_0_0_4px_rgba(56,189,248,0.22)]"
                      : "bg-[#28c840] shadow-[0_0_0_3px_rgba(40,200,64,0.28)]"
                  }`}
                />
                {featured ? <span className="max-sm:sr-only">{status}</span> : status}
              </span>
            )}
          </>
        ) : (
          <>
            <div className="flex min-w-0 flex-1 items-end gap-1 overflow-hidden">
              <span className="truncate rounded-t-md bg-panel px-2.5 py-1 font-mono text-[11px] text-sky-100">
                {file}
              </span>
              {secondary ? (
                <span className="truncate px-2.5 py-1 font-mono text-[11px] text-slate-500">{secondary}</span>
              ) : null}
            </div>
            {badge ? (
              <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-sky-300">
                {badge}
              </span>
            ) : null}
          </>
        )}
      </header>
      <div className={`${review ? "flex min-h-0 flex-1 flex-col" : ""} ${bodyClassName}`}>{children}</div>
      {footer ? (
        <footer
          className={`mt-auto flex shrink-0 justify-between border-t border-blue-300/10 bg-[#081226]/90 font-mono text-[#6f86ad] ${
            compact
              ? "flex-wrap items-center gap-x-3 gap-y-1 px-3.5 py-2 text-[11.5px]"
              : "flex-col items-start gap-2 px-4 py-3 text-xs md:flex-row md:items-center md:gap-4 md:py-2.5"
          }`}
        >
          {footer}
        </footer>
      ) : hero ? (
        <footer className="flex items-center justify-between border-t border-white/10 bg-chrome px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>
            <span className="mr-1.5 text-sky-400">&lt;/&gt;</span>
            {file}
          </span>
          <span>UTF-8 · TypeScript React</span>
        </footer>
      ) : about ? (
        <footer className="flex items-center justify-between border-t border-blue-300/10 bg-[#081226]/90 px-4 py-2.5 font-mono text-xs text-[#6f86ad]">
          <span>{file}</span>
          <span>UTF-8 · Markdown</span>
        </footer>
      ) : services ? (
        <footer className="flex items-center justify-between border-t border-blue-300/10 bg-[#081226]/90 px-4 py-2.5 font-mono text-xs text-[#6f86ad]">
          <span>{file}</span>
          <span>UTF-8 · TypeScript</span>
        </footer>
      ) : status ? (
        <footer className="flex items-center justify-between border-t border-white/10 bg-chrome px-3 py-1.5 font-mono text-[10px] text-slate-500">
          <span>Ln 1, Col 1</span>
          <span className="text-sky-300">{status}</span>
        </footer>
      ) : null}
    </article>
  )
}
