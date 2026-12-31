import { useEffect, useRef, useState } from "react"
import "@google/model-viewer"
import useModelFallback from "../../hooks/useModelFallback"

const MODEL_SRC = "/models/fred-desk.glb"
const POSTER_SRC = "/images/posters/fred-desk-poster.webp"
const ALT = "3D avatar of Fred Kamm typing at a desk, then leaning back to watch code appear on his monitor"
const SEQUENCE = "DeskSequence"
const IDLE = "DeskIdle"

// Camera. Raise CAMERA_TARGET_HEIGHT to move the view up, lower
// CAMERA_VERTICAL_ANGLE to look down more steeply (90 is level).
const CAMERA_TARGET_HEIGHT = 0.9 // meters
const CAMERA_VERTICAL_ANGLE = 80 // degrees
const CAMERA_DISTANCE = 2.85 // meters
const CAMERA_TARGET = `-0.01m ${CAMERA_TARGET_HEIGHT.toFixed(2)}m 0.041m`
const CAMERA_ORBIT = `76deg ${CAMERA_VERTICAL_ANGLE}deg ${CAMERA_DISTANCE}m`

const HALF_H_TAN = Math.tan((22.15 * Math.PI) / 180)
const MIN_VERTICAL_FOV = 44.3
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

function framing(width, height) {
  const fov = Math.max(MIN_VERTICAL_FOV, (2 * Math.atan(HALF_H_TAN / (width / height)) * 180) / Math.PI)
  const halfHeight = CAMERA_DISTANCE * Math.tan((fov * Math.PI) / 360)
  return {
    fov: `${fov.toFixed(2)}deg`,
    glowY: 50 - ((1.0 - CAMERA_TARGET_HEIGHT) / halfHeight) * 50,
  }
}

export default function DeskScene() {
  const frameRef = useRef(null)
  const viewerRef = useRef(null)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(REDUCED_QUERY).matches)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const [idle, setIdle] = useState(false)
  const [view, setView] = useState(() => framing(480, 600))
  const { failed, showPoster } = useModelFallback(viewerRef, near && !reducedMotion)
  const shown = ready && !failed

  useEffect(() => {
    const media = window.matchMedia(REDUCED_QUERY)
    const syncMotion = () => setReducedMotion(media.matches)
    syncMotion()
    media.addEventListener("change", syncMotion)
    return () => media.removeEventListener("change", syncMotion)
  }, [])

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || reducedMotion) return undefined

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) setView(framing(width, height))
    })
    resize.observe(frame)

    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        approach.disconnect()
      },
      { rootMargin: "600px 0px" },
    )
    approach.observe(frame)

    return () => {
      resize.disconnect()
      approach.disconnect()
    }
  }, [reducedMotion])

  useEffect(() => {
    const frame = frameRef.current
    const viewer = viewerRef.current
    if (!frame || !viewer || reducedMotion || !near) return undefined

    let phase = "loading" // loading -> waiting -> switching -> sequence -> switching -> idle
    let visible = false
    let cancelled = false
    let raf = 0

    const playIdle = async () => {
      if (phase !== "sequence") return
      raf = 0
      phase = "switching"
      viewer.animationCrossfadeDuration = 0
      viewer.animationName = IDLE
      await viewer.updateComplete
      if (cancelled) return
      viewer.play({ repetitions: Infinity })
      phase = "idle"
      setIdle(true)
    }

    const watchSequenceEnd = () => {
      if (phase !== "sequence") return
      if (
        viewer.animationName === SEQUENCE &&
        viewer.duration > 0 &&
        viewer.currentTime >= viewer.duration - 0.05
      ) {
        playIdle()
        return
      }
      raf = requestAnimationFrame(watchSequenceEnd)
    }

    const playSequence = async () => {
      phase = "switching"
      setIdle(false)
      // Switching while paused skips model-viewer's crossfade, which would
      // otherwise be left broken by the currentTime reset below.
      viewer.pause()
      viewer.animationCrossfadeDuration = 0
      viewer.animationName = SEQUENCE
      await viewer.updateComplete
      if (cancelled) return
      viewer.currentTime = 0
      viewer.play({ repetitions: 1 })
      phase = "sequence"
      raf = requestAnimationFrame(watchSequenceEnd)
    }

    const holdFirstFrame = () => {
      viewer.animationName = SEQUENCE
      viewer.currentTime = 0
      viewer.pause()
    }

    const onLoad = () => {
      if (phase !== "loading") return
      holdFirstFrame()
      raf = requestAnimationFrame(() => {
        holdFirstFrame()
        raf = requestAnimationFrame(() => {
          raf = 0
          phase = "waiting"
          setReady(true)
          if (visible) playSequence()
        })
      })
    }

    const onClick = () => {
      if (phase === "idle") playSequence()
    }

    const inView = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.39
        if (!visible) return
        inView.disconnect()
        if (phase === "waiting") playSequence()
      },
      { threshold: 0.4 },
    )
    inView.observe(frame)

    viewer.addEventListener("load", onLoad)
    frame.addEventListener("click", onClick)
    if (viewer.loaded) onLoad()

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      inView.disconnect()
      viewer.removeEventListener("load", onLoad)
      frame.removeEventListener("click", onClick)
      setReady(false)
      setIdle(false)
    }
  }, [reducedMotion, near])

  if (reducedMotion) {
    return (
      <div className="h-full w-full bg-well">
        <img src={POSTER_SRC} alt={ALT} loading="lazy" className="h-full w-full object-contain" />
      </div>
    )
  }

  return (
    <div
      ref={frameRef}
      className={`relative h-full w-full bg-well ${idle ? "cursor-pointer" : ""}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}
        style={{
          background: `radial-gradient(circle at 20% ${view.glowY.toFixed(1)}%, rgba(59, 130, 246, 0.28), rgba(59, 130, 246, 0.08) 22%, transparent 42%)`,
        }}
      />
      {showPoster ? (
        <img src={POSTER_SRC} alt={ALT} className="pointer-events-none absolute inset-0 h-full w-full object-contain" />
      ) : null}
      {near ? (
        <model-viewer
          ref={viewerRef}
          src={MODEL_SRC}
          alt={ALT}
          loading="eager"
          animation-name={SEQUENCE}
          interaction-prompt="none"
          environment-image="neutral"
          exposure="0.98"
          camera-orbit={CAMERA_ORBIT}
          min-camera-orbit={CAMERA_ORBIT}
          max-camera-orbit={CAMERA_ORBIT}
          camera-target={CAMERA_TARGET}
          // model-viewer widens field-of-view and max-field-of-view in narrow
          // panels. min-field-of-view is applied as given, so pinning the other
          // two below it holds the effective field of view at view.fov.
          field-of-view="1deg"
          max-field-of-view="1deg"
          min-field-of-view={view.fov}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}
          style={{
            width: "100%",
            height: "100%",
            background: "transparent",
            pointerEvents: "none",
            "--poster-color": "transparent",
            "--progress-bar-height": "0px",
          }}
        />
      ) : null}
    </div>
  )
}
