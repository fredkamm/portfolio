import { useCallback, useEffect, useRef, useState } from "react"
import "@google/model-viewer"
import useModelFallback from "../../hooks/useModelFallback"

const MODEL_SRC = "/models/fred-avatar.glb"
const POSTER_SRC = "/images/posters/fred-avatar-poster.png"

function heroEntranceDone() {
  return document.documentElement.dataset.heroOpen === "true"
}

export default function HeroAvatar() {
  const viewerRef = useRef(null)
  const wavingRef = useRef(false)
  const startedRef = useRef(false)
  const waveWatchRef = useRef(0)
  const watchWaveEndRef = useRef(() => {})
  const [reducedMotion, setReducedMotion] = useState(false)
  const [modelReady, setModelReady] = useState(false)
  const [entranceDone, setEntranceDone] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const { failed, showPoster } = useModelFallback(viewerRef, !reducedMotion)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncMotion = () => setReducedMotion(media.matches)
    syncMotion()
    media.addEventListener("change", syncMotion)
    return () => media.removeEventListener("change", syncMotion)
  }, [])

  useEffect(() => {
    if (reducedMotion) return undefined

    const syncEntrance = () => setEntranceDone(heroEntranceDone())
    syncEntrance()

    const observer = new MutationObserver(syncEntrance)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-hero-open"],
    })
    window.addEventListener("scroll", syncEntrance, { passive: true })
    window.addEventListener("resize", syncEntrance)
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", syncEntrance)
      window.removeEventListener("resize", syncEntrance)
    }
  }, [reducedMotion])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer || reducedMotion) return undefined

    let cancelled = false
    let raf1 = 0
    let raf2 = 0

    const applyArmsDown = () => {
      viewer.animationName = "Idle"
      viewer.currentTime = 0
      viewer.play({ repetitions: Infinity })
    }

    const revealAfterPose = () => {
      applyArmsDown()
      raf1 = requestAnimationFrame(() => {
        applyArmsDown()
        raf2 = requestAnimationFrame(() => {
          if (!cancelled) {
            setModelReady(true)
            setRevealed(true)
          }
        })
      })
    }

    const onLoad = () => revealAfterPose()
    viewer.addEventListener("load", onLoad)
    if (viewer.loaded) revealAfterPose()
    return () => {
      cancelled = true
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      viewer.removeEventListener("load", onLoad)
    }
  }, [reducedMotion])

  const stopWaveWatch = useCallback(() => {
    if (!waveWatchRef.current) return
    cancelAnimationFrame(waveWatchRef.current)
    waveWatchRef.current = 0
  }, [])

  const playIdle = useCallback(() => {
    const viewer = viewerRef.current
    if (!viewer) return
    stopWaveWatch()
    wavingRef.current = false
    viewer.animationCrossfadeDuration = 150
    viewer.animationName = "Idle"
    viewer.currentTime = 0
    viewer.play({ repetitions: Infinity })
  }, [stopWaveWatch])

  useEffect(() => {
    watchWaveEndRef.current = () => {
      const viewer = viewerRef.current
      if (!viewer || !wavingRef.current) {
        waveWatchRef.current = 0
        return
      }
      if (
        viewer.animationName === "Wave" &&
        viewer.duration > 0 &&
        viewer.currentTime >= viewer.duration - 0.15
      ) {
        playIdle()
        return
      }
      waveWatchRef.current = requestAnimationFrame(watchWaveEndRef.current)
    }
  }, [playIdle])

  const playWave = useCallback(() => {
    const viewer = viewerRef.current
    if (!viewer || wavingRef.current) return
    wavingRef.current = true
    stopWaveWatch()
    viewer.animationCrossfadeDuration = 150
    viewer.animationName = "Wave"
    viewer.currentTime = 0
    viewer.play({ repetitions: 1 })
    waveWatchRef.current = requestAnimationFrame(watchWaveEndRef.current)
  }, [stopWaveWatch])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer || reducedMotion) return undefined

    const onClick = () => {
      if (wavingRef.current) return
      playWave()
    }
    viewer.addEventListener("click", onClick)
    return () => {
      viewer.removeEventListener("click", onClick)
    }
  }, [reducedMotion, playWave])

  useEffect(() => {
    if (!reducedMotion) return undefined
    stopWaveWatch()
    wavingRef.current = false
    return undefined
  }, [reducedMotion, stopWaveWatch])

  useEffect(() => {
    if (reducedMotion || !modelReady || !entranceDone || startedRef.current) return
    startedRef.current = true
    playWave()
  }, [reducedMotion, modelReady, entranceDone, playWave])

  useEffect(() => () => stopWaveWatch(), [stopWaveWatch])

  if (reducedMotion) {
    return (
      <img
        src={POSTER_SRC}
        alt="Fred Kamm"
        className="h-full w-full object-cover"
      />
    )
  }

  return (
    <>
      {showPoster ? (
        <img
          src={POSTER_SRC}
          alt="Fred Kamm"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <model-viewer
        ref={viewerRef}
        src={MODEL_SRC}
        alt="Fred Kamm 3D avatar"
        camera-controls
        disable-zoom
        disable-pan
        touch-action="pan-y"
        interaction-prompt="none"
        environment-image="neutral"
        shadow-intensity="0.4"
        exposure="1.05"
        camera-orbit="10deg 82deg 2.28m"
        camera-target="0m 1.34m 0m"
        min-camera-orbit="-16deg 82deg 2.28m"
        max-camera-orbit="32deg 82deg 2.28m"
        field-of-view="26deg"
        interpolation-decay="120"
        className={`h-full w-full transition-opacity duration-300 ${revealed && !failed ? "opacity-100" : "opacity-0"}`}
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
          "--poster-color": "transparent",
        }}
      />
    </>
  )
}
