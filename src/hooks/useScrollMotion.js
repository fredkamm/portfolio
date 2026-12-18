import { useLayoutEffect } from "react"
import "../styles/motion.css"

const TABS = ["home", "about", "do", "work", "skills", "reviews", "contact"]

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

function pass(el) {
  if (!el) return 1
  const rect = el.getBoundingClientRect()
  const view = window.innerHeight
  return clamp((view * 0.9 - rect.top) / (view * 0.5 + rect.height * 0.4), 0, 1)
}

function installLabel(progress, index) {
  const start = index / 6
  const end = (index + 1) / 6
  if (progress >= end - 0.0001) return "✓ installed"
  if (progress > start) return "installing..."
  return "queued"
}

export default function useScrollMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const fine = window.matchMedia("(pointer: fine)")
    const title = document.querySelector("[data-ide-title]")
    const indicator = document.getElementById("tab-indicator")
    const track = document.querySelector("[data-hero-track]")
    const marquee = document.querySelector("[data-marquee]")
    const marqueeStrip = document.querySelector("[data-marquee-strip]")
    const preview = document.querySelector("[data-work-preview]")
    const about = document.getElementById("about")
    const services = document.getElementById("do")
    const portrait = document.querySelector("[data-about-portrait]")
    const skills = document.getElementById("skills")
    const skillCards = [...document.querySelectorAll("[data-skill-card]")]
    const skillFiles = [...document.querySelectorAll("[data-skill-file]")]
    const skillStatus = document.querySelector("[data-skills-status]")
    const depthNodes = [
      ...document.querySelectorAll(
        ".editor-window:not([data-hero-window]):not([data-fan]):not([data-about-window])",
      ),
    ]
    const aboutWords = document.querySelectorAll("[data-about-word]").length || 1
    about?.style.setProperty("--word-step", (0.62 / aboutWords).toFixed(5))
    const fanNodes = [...document.querySelectorAll("[data-fan]")]
    const fanGrids = [...document.querySelectorAll("[data-fan-grid]")]

    const finishSkills = () => {
      skillCards.forEach((card) => {
        card.dataset.installStatus = "✓ installed"
        const readout = card.querySelector("[data-install-readout]")
        if (readout) readout.textContent = "✓ installed"
      })
      if (skillStatus) skillStatus.textContent = "$ npm install ./skills — 6/6 packages"
    }

    if (reduced.matches) {
      root.style.setProperty("--hero-p", "1")
      root.dataset.heroOpen = "true"
      finishSkills()
      return undefined
    }

    let target = window.scrollY
    let wheeling = false
    let expected = null
    let lastWheel = 0
    let lastY = window.scrollY
    let velocity = 0
    let marqueeX = 0
    let marqueeStamp = performance.now()
    let marqueePaused = false
    const pauseMarquee = () => {
      marqueePaused = true
    }
    const resumeMarquee = () => {
      marqueePaused = false
    }
    const hoverMarquee = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (hoverMarquee && marqueeStrip) {
      marqueeStrip.addEventListener("mouseenter", pauseMarquee)
      marqueeStrip.addEventListener("mouseleave", resumeMarquee)
    }
    let pointer = { inside: false, tx: 0, ty: 0, x: 0, y: 0 }
    let skillKey = ""
    let raf = 0

    const setY = (y) => {
      expected = y
      window.scrollTo({ top: y, left: 0, behavior: "instant" })
    }

    const releaseWheel = () => {
      wheeling = false
      expected = null
    }

    const onWheel = (event) => {
      if (reduced.matches || !fine.matches || event.ctrlKey) return
      const field = event.target.closest?.("textarea, input, select")
      if (field) return
      event.preventDefault()
      let delta = event.deltaY
      if (event.deltaMode === 1) delta *= 16
      if (event.deltaMode === 2) delta *= window.innerHeight
      if (!wheeling) target = window.scrollY
      target = clamp(target + delta, 0, maxScroll())
      wheeling = true
      lastWheel = performance.now()
    }

    const onScroll = () => {
      const y = window.scrollY
      if (expected !== null && Math.abs(y - expected) < 2) return
      if (wheeling && performance.now() - lastWheel < 140) return
      target = y
      releaseWheel()
    }

    const onKey = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        releaseWheel()
      }
    }

    const onClick = (event) => {
      if (event.target.closest?.('a[href^="#"]')) releaseWheel()
    }

    const onPointer = (event) => {
      const card = event.target.closest?.(".editor-window")
      if (card) {
        const rect = card.getBoundingClientRect()
        card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
        card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
      }
      const frame = event.target.closest?.("[data-work-preview]")
      if (!frame) {
        pointer.inside = false
        return
      }
      const rect = frame.getBoundingClientRect()
      pointer.inside = true
      pointer.tx = (event.clientX - rect.left) / rect.width - 0.5
      pointer.ty = (event.clientY - rect.top) / rect.height - 0.5
    }

    const onLeave = () => {
      pointer.inside = false
    }

    const frame = () => {
      if (wheeling && fine.matches) {
        const next = window.scrollY + (target - window.scrollY) * 0.12
        if (Math.abs(target - next) < 0.6) {
          setY(target)
          releaseWheel()
        } else {
          setY(next)
        }
      }

      const y = window.scrollY
      const raw = y - lastY
      velocity += (raw - velocity) * 0.22
      lastY = y
      const limit = maxScroll()
      root.style.setProperty("--scroll-p", (limit ? y / limit : 0).toFixed(4))

      const desktopHero = window.innerWidth >= 1024
      if (!desktopHero) {
        root.style.setProperty("--hero-p", "1")
        root.dataset.heroOpen = "true"
        if (track) {
          const depth = clamp(track.getBoundingClientRect().top / window.innerHeight, -6, 6)
          root.style.setProperty("--hero-depth", depth.toFixed(3))
        }
      } else if (track) {
        const start = y + track.getBoundingClientRect().top
        const range = Math.max(1, track.offsetHeight - window.innerHeight)
        const heroP = clamp((y - start) / range, 0, 1)
        root.style.setProperty("--hero-p", heroP.toFixed(4))
        root.dataset.heroOpen = heroP > 0.82 ? "true" : "false"
      }

      let active = TABS[0]
      const marker = y + 96
      for (const id of TABS) {
        const section = document.getElementById(id)
        if (!section) continue
        if (y + section.getBoundingClientRect().top <= marker) active = id
      }
      const file = document.querySelector(`[data-tab="${active}"]`)?.textContent?.trim()
      if (title && file) {
        const nextTitle = `fredkamm — ${file}`
        if (title.textContent !== nextTitle) title.textContent = nextTitle
      }
      document.querySelectorAll("[data-tab]").forEach((tab) => {
        const on = tab.dataset.tab === active
        tab.dataset.active = on ? "true" : "false"
        if (on) tab.setAttribute("aria-current", "true")
        else tab.removeAttribute("aria-current")
      })
      if (indicator) {
        const tab = [...document.querySelectorAll(`[data-tab="${active}"]`)].find((node) => node.offsetParent)
        if (tab) {
          indicator.style.setProperty("--tab-x", `${tab.offsetLeft}px`)
          indicator.style.setProperty("--tab-w", `${tab.offsetWidth}px`)
        }
      }

      if (marquee) {
        const now = performance.now()
        const dt = Math.min(0.05, (now - marqueeStamp) / 1000)
        marqueeStamp = now
        const copies = Number(marquee.dataset.copies) || 3
        const loop = marquee.scrollWidth / copies
        if (loop) {
          if (!marqueePaused) {
            const speed = 40 + Math.min(50, Math.abs(velocity) * 1.8)
            marqueeX = (marqueeX + speed * dt) % loop
          }
          marquee.style.setProperty("--marquee-x", (-marqueeX).toFixed(2))
          marquee.style.setProperty("--marquee-skew", (marqueePaused ? 0 : clamp(velocity * -0.08, -6, 6)).toFixed(2))
        }
      }

      const tiltFor = (node) => {
        const rect = node.getBoundingClientRect()
        const delta = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
        node.style.setProperty("--tilt", clamp(delta * 9, -6.5, 6.5).toFixed(3))
      }
      depthNodes.forEach(tiltFor)
      fanNodes.forEach(tiltFor)
      fanGrids.forEach((grid) => grid.style.setProperty("--fan-p", pass(grid).toFixed(4)))

      if (about) {
        const rect = about.getBoundingClientRect()
        const view = window.innerHeight
        const progress = clamp((view * 0.72 - rect.top) / (view * 0.54), 0, 1)
        about.style.setProperty("--about-p", progress.toFixed(4))
      }
      if (services) {
        const rect = services.getBoundingClientRect()
        const view = window.innerHeight
        const progress = clamp((view * 0.8 - rect.top) / (view * 0.58), 0, 1)
        services.style.setProperty("--do-p", progress.toFixed(4))
      }
      if (portrait) {
        const rect = portrait.getBoundingClientRect()
        const travel = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1)
        portrait.style.setProperty("--about-y", (-14 + travel * 28).toFixed(2))
      }

      if (preview) {
        const rect = preview.getBoundingClientRect()
        const shift = clamp((window.innerHeight * 0.5 - rect.top) * 0.07, -22, 22)
        const glare = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1)
        pointer.x += ((pointer.inside ? pointer.tx : 0) - pointer.x) * 0.16
        pointer.y += ((pointer.inside ? pointer.ty : 0) - pointer.y) * 0.16
        preview.style.setProperty("--work-y", shift.toFixed(2))
        preview.style.setProperty("--glare", glare.toFixed(4))
        preview.style.setProperty("--hx", pointer.x.toFixed(3))
        preview.style.setProperty("--hy", pointer.y.toFixed(3))
      }

      if (skills) {
        const progress = pass(skills)
        const parts = skillCards.map((card, index) => installLabel(progress, index))
        const key = parts.join("|")
        if (key !== skillKey) {
          skillKey = key
          let activeFile = 0
          parts.forEach((label, index) => {
            const card = skillCards[index]
            card.dataset.installStatus = label
            const readout = card.querySelector("[data-install-readout]")
            if (readout) readout.textContent = label
            if (label !== "queued") activeFile = index
          })
          skillFiles.forEach((button, index) => {
            button.dataset.active = index === activeFile ? "true" : "false"
          })
          const done = parts.filter((label) => label === "✓ installed").length
          if (skillStatus) skillStatus.textContent = `$ npm install ./skills — ${done}/6 packages`
        }
      }

      raf = requestAnimationFrame(frame)
    }

    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", onKey)
    document.addEventListener("click", onClick)
    window.addEventListener("pointermove", onPointer, { passive: true })
    window.addEventListener("pointerleave", onLeave)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("click", onClick)
      window.removeEventListener("pointermove", onPointer)
      window.removeEventListener("pointerleave", onLeave)
      marqueeStrip?.removeEventListener("mouseenter", pauseMarquee)
      marqueeStrip?.removeEventListener("mouseleave", resumeMarquee)
    }
  }, [])
}
