export default function EditorWindow({
  file,
  secondary,
  badge,
  status,
  className = "",
  bodyClassName = "",
  children,
}) {
  return (
    <article
      className={`overflow-hidden rounded-xl border border-white/10 bg-panel shadow-editor ${className}`}
    >
      <header className="flex items-center gap-3 border-b border-white/10 bg-chrome px-3 py-2">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <div className="flex min-w-0 flex-1 items-end gap-1 overflow-hidden">
          <span className="truncate rounded-t-md bg-panel px-2.5 py-1 font-mono text-[11px] text-sky-100">
            {file}
          </span>
          {secondary ? (
            <span className="truncate px-2.5 py-1 font-mono text-[11px] text-slate-500">
              {secondary}
            </span>
          ) : null}
        </div>
        {badge ? (
          <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-sky-300">
            {badge}
          </span>
        ) : null}
      </header>
      <div className={bodyClassName}>{children}</div>
      {status ? (
        <footer className="flex items-center justify-between border-t border-white/10 bg-chrome px-3 py-1.5 font-mono text-[10px] text-slate-500">
          <span>Ln 1, Col 1</span>
          <span className="text-sky-300">{status}</span>
        </footer>
      ) : null}
    </article>
  )
}
