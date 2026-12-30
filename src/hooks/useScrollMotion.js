import { useLayoutEffect } from "react"
import "../styles/motion.css"

const TABS = ["home", "about", "do", "work", "skills", "reviews", "contact"]

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

function follow(rate, dt) {
  return 1 - Math.exp(-rate * dt)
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
    const workFeatured = document.querySelector("[data-work-featured]")
    const workRow = document.querySelector("[data-work-row]")
    const about = document.getElementById("about")?.querySelector(".editor-window")
    const services = document.getElementById("do")?.querySelector(".editor-window")
    const skillsWindow = document.getElementById("skills")?.querySelector(".editor-window")
    const portrait = document.querySelector("[data-about-portrait]")
    const skillCards = [...document.querySelectorAll("[data-skill-card]")]
    const skillFiles = [...document.querySelectorAll("[data-skill-file]")]
    const skillStatus = document.querySelector("[data-skills-status]")
    const depthNodes = [
      ...document.querySelectorAll(
        ".editor-window:not([data-hero-window]):not([data-fan]):not([data-about-window]):not([data-skills-window]):not([data-services-window]):not([data-review-card]):not([data-contact-window])",
      ),
    ]
    const aboutWords = document.querySelectorAll("[data-about-word]").length || 1
    const wordStep = 1.18 / Math.max(1, aboutWords - 1)
    about?.style.setProperty("--word-step", wordStep.toFixed(5))
    const fanNodes = [...document.querySelectorAll("[data-fan]")]

    const setSkillStatus = (done) => {
      if (skillStatus) skillStatus.textContent = `$ npm install ./skills: ${done}/${skillCards.length} packages`
    }

    const finishSkills = () => {
      skillCards.forEach((card) => {
        card.dataset.installStatus = "✓ installed"
        const readout = card.querySelector("[data-install-readout]")
        if (readout) readout.textContent = "✓ installed"
      })
      setSkillStatus(skillCards.length)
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
    const reviewGrid = document.querySelector("[data-review-grid]")
    const contactSection = document.getElementById("contact")
    const archiveBar = document.querySelector("[data-work-archive]")
    const standard = [about, services, skillsWindow, reviewGrid].filter(Boolean)
    const workEls = [workFeatured, workRow, archiveBar].filter(Boolean)
    const watched = [...standard, ...workEls, contactSection].filter(Boolean)
    let skillTimers = []
    let raf = 0

    const resetSkills = () => {
      skillTimers.forEach((id) => window.clearTimeout(id))
      skillTimers = []
      skillCards.forEach((card) => {
        card.dataset.installStatus = "queued"
        card.dataset.active = "false"
        const readout = card.querySelector("[data-install-readout]")
        if (readout) readout.textContent = "queued"
      })
      skillFiles.forEach((button) => {
        button.dataset.active = "false"
      })
      setSkillStatus(0)
    }

    const playSkills = () => {
      resetSkills()
      skillCards.forEach((card, index) => {
        skillTimers.push(
          window.setTimeout(() => {
            if (skillsWindow?.dataset.inview !== "true") return
            card.dataset.installStatus = "installing..."
            const readout = card.querySelector("[data-install-readout]")
            if (readout) readout.textContent = "installing..."
            skillFiles.forEach((button, fileIndex) => {
              button.dataset.active = fileIndex === index ? "true" : "false"
            })
            skillCards.forEach((node, cardIndex) => {
              node.dataset.active = cardIndex === index ? "true" : "false"
            })
            skillTimers.push(
              window.setTimeout(() => {
                if (skillsWindow?.dataset.inview !== "true") return
                card.dataset.installStatus = "✓ installed"
                if (readout) readout.textContent = "✓ installed"
                setSkillStatus(index + 1)
              }, 260),
            )
          }, index * 240),
        )
      })
    }

    const markInview = (el, on) => {
      if ((el.dataset.inview === "true") === on) return
      el.dataset.inview = on ? "true" : "false"
      if (el === skillsWindow) {
        if (on) playSkills()
        else resetSkills()
      }
    }

    const releaseBelow = () => {
      const limit = window.innerHeight * 0.95
      watched.forEach((el) => {
        if (el.getBoundingClientRect().top > limit) markInview(el, false)
      })
    }

    const makeObserver = (elements, minRatio) => {
      if (!elements.length) return null
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= minRatio) markInview(entry.target, true)
          })
        },
        { threshold: [0, minRatio] },
      )
      elements.forEach((el) => obs.observe(el))
      return obs
    }
    const observers = [makeObserver(standard, 0.35), makeObserver(workEls, 0.25), makeObserver(contactSection ? [contactSection] : [], 0.12)].filter(Boolean)

    // Stacked cards on narrow screens can be too tall to ever reach the observer threshold.
    const tallEls = [
      [workRow, 0.25],
      [skillsWindow, 0.35],
      [services, 0.35],
    ].filter(([el]) => el)
    const revealTall = () => {
      const view = window.innerHeight
      const cap = view * 0.6
      tallEls.forEach(([el, minRatio]) => {
        if (el.dataset.inview === "true") return
        const rect = el.getBoundingClientRect()
        if (rect.height * minRatio <= cap) return
        const visible = Math.min(rect.bottom, view) - Math.max(rect.top, 0)
        if (visible >= cap) markInview(el, true)
      })
    }

    const syncContact = () => {
      if (!contactSection) return
      const rect = contactSection.getBoundingClientRect()
      const view = window.innerHeight
      if (rect.top > view * 0.95) {
        markInview(contactSection, false)
        return
      }
      const visible = Math.min(rect.bottom, view) - Math.max(rect.top, 0)
      const ratio = visible / Math.max(rect.height, 1)
      const above = rect.bottom <= 0
      const jumpedIn = rect.top < view * 0.4 && rect.bottom > 0
      if (ratio >= 0.12 || above || jumpedIn) markInview(contactSection, true)
    }
    syncContact()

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
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && event.target.closest?.("[data-scroll-x]")) return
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
      releaseBelow()
    }

    const onKey = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        releaseWheel()
      }
    }

    const onClick = (event) => {
      if (event.target.closest?.('a[href^="#"]') || event.target.closest?.("[data-back-to-top]")) {
        releaseWheel()
        if (event.target.closest?.("[data-back-to-top]")) target = 0
      }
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
      const now = performance.now()
      const dt = Math.min(0.05, (now - marqueeStamp) / 1000)
      marqueeStamp = now

      if (wheeling && fine.matches) {
        const next = window.scrollY + (target - window.scrollY) * follow(7.66, dt)
        if (Math.abs(target - next) < 0.6) {
          setY(target)
          releaseWheel()
        } else {
          setY(next)
        }
      }

      const y = window.scrollY
      const frameDelta = ((y - lastY) * 0.016667) / Math.max(dt, 0.001)
      velocity += (frameDelta - velocity) * follow(14.9, dt)
      lastY = y
      releaseBelow()
      revealTall()
      syncContact()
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
        const nextTitle = `fredkamm · ${file}`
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
      if (portrait) {
        const rect = portrait.getBoundingClientRect()
        const travel = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1)
        portrait.style.setProperty("--about-y", (-14 + travel * 28).toFixed(2))
      }

      if (preview) {
        const rect = preview.getBoundingClientRect()
        const shift = clamp((window.innerHeight * 0.5 - rect.top) * 0.07, -22, 22)
        const glare = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1)
        const glide = follow(10.43, dt)
        pointer.x += ((pointer.inside ? pointer.tx : 0) - pointer.x) * glide
        pointer.y += ((pointer.inside ? pointer.ty : 0) - pointer.y) * glide
        preview.style.setProperty("--work-y", shift.toFixed(2))
        preview.style.setProperty("--glare", glare.toFixed(4))
        preview.style.setProperty("--hx", pointer.x.toFixed(3))
        preview.style.setProperty("--hy", pointer.y.toFixed(3))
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
      observers.forEach((obs) => obs.disconnect())
      skillTimers.forEach((id) => window.clearTimeout(id))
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
