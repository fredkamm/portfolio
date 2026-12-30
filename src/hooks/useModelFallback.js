import { useEffect, useState } from "react"

const STALL_MS = 6000

// True when a model-viewer fails or stalls while on screen, so a still image can stand in.
export default function useModelFallback(viewerRef, enabled) {
  const [failed, setFailed] = useState(false)
  const [stalled, setStalled] = useState(false)

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer || !enabled) return undefined

    let timer = 0
    // model-viewer reports a failed download as a loaded model with no animations.
    const onLoad = () => {
      window.clearTimeout(timer)
      observer.disconnect()
      const empty = viewer.availableAnimations.length === 0
      setFailed(empty)
      setStalled(false)
    }
    const onError = () => setFailed(true)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || timer) return
      timer = window.setTimeout(() => setStalled(true), STALL_MS)
    })

    viewer.addEventListener("load", onLoad)
    viewer.addEventListener("error", onError)
    if (viewer.loaded) onLoad()
    else observer.observe(viewer)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      viewer.removeEventListener("load", onLoad)
      viewer.removeEventListener("error", onError)
    }
  }, [viewerRef, enabled])

  return { failed, showPoster: enabled && (failed || stalled) }
}
