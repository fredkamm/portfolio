import { useEffect, useRef } from "react"

function canPlayVideo() {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(hover: none)").matches
  )
}

export default function MediaSlot({
  src,
  alt = "",
  label = "",
  icon: Icon,
  className = "",
  video,
  playing = false,
}) {
  const frame = `relative overflow-hidden bg-well ${className}`
  const initials = !Icon && label.length > 0 && label.length <= 4 && !/[\s.]/.test(label)
  const videoRef = useRef(null)

  useEffect(() => {
    const node = videoRef.current
    if (!node || !video || !src) return
    if (playing && canPlayVideo()) {
      node.play()?.catch(() => {})
      return
    }
    node.pause()
    node.currentTime = 0
  }, [playing, video, src])

  if (src && video) {
    return (
      <video
        ref={videoRef}
        src={video}
        poster={src}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt || label}
        className={`h-full w-full object-cover ${frame}`}
      />
    )
  }

  if (src) {
    return <img src={src} alt={alt || label} className={`h-full w-full object-cover ${frame}`} />
  }

  return (
    <div className={`flex items-center justify-center ${frame}`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.09) 1px, transparent 1px)",
          backgroundSize: initials ? "10px 10px" : "22px 22px",
        }}
      />
      <div className="pointer-events-none absolute inset-2 rounded-md border border-sky-400/25 sm:inset-3" />
      <div className="relative px-3 text-center">
        {Icon ? (
          <div className="flex flex-col items-center gap-3 px-3">
            <Icon className="h-10 w-10 text-sky-400" strokeWidth={1.5} aria-hidden="true" />
            <p className="font-mono text-sm text-slate-100">{alt || label}</p>
          </div>
        ) : initials ? (
          <p className="font-mono text-sm font-medium tracking-wide text-sky-100">{label}</p>
        ) : (
          <>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-300/80">
              Coming soon
            </p>
            {label ? <p className="mt-2 font-mono text-sm text-slate-100">{label}</p> : null}
          </>
        )}
      </div>
    </div>
  )
}
