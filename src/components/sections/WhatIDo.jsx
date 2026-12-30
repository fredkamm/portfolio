import { useEffect, useRef, useState } from "react"
import {
  AtSign,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  ClipboardCheck,
  Cloud,
  Code,
  Compass,
  CreditCard,
  Gamepad2,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  MonitorSmartphone,
  Palette,
  PencilRuler,
  Plug,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react"
import { services } from "../../data/portfolioData"
import EditorWindow from "../ui/EditorWindow"

const icons = {
  AtSign,
  ChartColumn,
  Clapperboard,
  ClipboardCheck,
  Cloud,
  Code,
  Compass,
  CreditCard,
  Gamepad2,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  MonitorSmartphone,
  Palette,
  PencilRuler,
  Plug,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
}

const motion = [
  { kind: "outer", fanX: 1 },
  { kind: "inner", fanX: 1 },
  { kind: "inner", fanX: -1 },
  { kind: "outer", fanX: -1 },
]

const gridClass = "col-start-1 row-start-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-400"

function ServiceBody({ item }) {
  const Icon = icons[item.icon]
  return (
    <>
      <span className="absolute right-4 top-4 font-mono text-xs text-[#3b5686]">{item.index}</span>
      <span className="mb-4 inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-blue-300/20 bg-gradient-to-br from-blue-600/35 to-sky-500/20 text-sky-300">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="mb-1.5 font-mono text-xs italic text-[#5b74a0]">{item.fn}()</p>
      <h3 className="text-[19px] font-semibold text-white">{item.title}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-slate-400">{item.description}</p>
    </>
  )
}

export default function WhatIDo() {
  const [active, setActive] = useState(0)
  const [scroll, setScroll] = useState({ left: 0, max: 0, ratio: 1 })
  const tabRefs = useRef([])
  const listRef = useRef(null)
  const group = services[active]

  const syncScroll = () => {
    const list = listRef.current
    if (!list) return
    setScroll({
      left: list.scrollLeft,
      max: Math.max(0, list.scrollWidth - list.clientWidth),
      ratio: list.scrollWidth ? list.clientWidth / list.scrollWidth : 1,
    })
  }

  useEffect(() => {
    const observer = new ResizeObserver(syncScroll)
    observer.observe(listRef.current)
    document.fonts?.ready.then(syncScroll)
    return () => observer.disconnect()
  }, [])

  const selectTab = (index) => {
    setActive(index)
    const list = listRef.current
    const tab = tabRefs.current[index]
    if (!list || !tab) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    })
  }

  const nudge = (direction) => {
    const list = listRef.current
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    list?.scrollBy({ left: direction * list.clientWidth * 0.6, behavior: reduce ? "auto" : "smooth" })
  }

  const canScroll = scroll.max > 1
  const progress = canScroll ? Math.min(1, Math.max(0, scroll.left / scroll.max)) : 0

  const onKeyDown = (event) => {
    const count = services.length
    const targets = {
      ArrowRight: (active + 1) % count,
      ArrowLeft: (active - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    selectTab(next)
    tabRefs.current[next]?.focus({ preventScroll: true })
  }

  return (
    <section id="do" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mb-6">
        <p className="font-mono text-xs">
          <span className="italic text-[#5b74a0]">// </span>
          <span className="text-[#c084fc]">services.ts</span>
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What I can <span className="text-sky-400">build for you</span>
        </h2>
        <p className="mt-3 text-sm text-[#8fa6cc]">
          The software, infrastructure, and design work I do.
        </p>
      </header>
      <EditorWindow data-services-window variant="services" file="services.ts" status="TypeScript">
        <div className="relative border-b border-blue-300/10 bg-[#081226]/70">
          <div
            ref={listRef}
            role="tablist"
            aria-label="Services"
            data-scroll-x
            onKeyDown={onKeyDown}
            onScroll={syncScroll}
            className="no-scrollbar relative flex max-w-full items-stretch overflow-x-auto overflow-y-hidden overscroll-x-contain"
          >
            {services.map((tab, index) => {
              const selected = index === active
              return (
                <button
                  key={tab.file}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  id={`services-tab-${tab.name}`}
                  aria-selected={selected}
                  aria-controls="services-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(index)}
                  className={`relative flex h-[44px] shrink-0 items-center whitespace-nowrap border-r border-blue-300/10 px-4 font-mono text-[12px] transition ${focusClass} ${
                    selected ? "bg-blue-500/15 text-slate-100" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {selected ? (
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-500 to-sky-400"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className={`mr-1.5 ${selected ? "text-sky-400" : "text-[#3b5686]"}`} aria-hidden="true">
                    &lt;/&gt;
                  </span>
                  {tab.file}
                </button>
              )
            })}
          </div>
          {canScroll ? (
            <>
              {scroll.left > 1 ? (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => nudge(-1)}
                  className="absolute inset-y-0 left-0 flex w-12 items-center bg-gradient-to-r from-[#081226] via-[#081226]/90 to-transparent pl-2 text-sky-400"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              ) : null}
              {scroll.left < scroll.max - 1 ? (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => nudge(1)}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-end bg-gradient-to-l from-[#081226] via-[#081226]/90 to-transparent pr-2 text-sky-400"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : null}
              <span className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5" aria-hidden="true">
                <span
                  className="absolute inset-y-0 rounded-full bg-sky-400/40"
                  style={{ width: `${scroll.ratio * 100}%`, left: `${progress * (1 - scroll.ratio) * 100}%` }}
                />
              </span>
            </>
          ) : null}
        </div>
        <div
          role="tabpanel"
          id="services-panel"
          aria-labelledby={`services-tab-${group.name}`}
          tabIndex={0}
          className={`md:grid md:grid-cols-[54px_1fr] ${focusClass}`}
        >
          <span className="hidden border-r border-blue-300/10 pr-3 pt-6 text-right font-mono text-xs leading-5 text-[#6f86ad] md:block">
            01
          </span>
          <p className="px-5 pt-6 font-mono text-[13px] leading-5 md:px-6">
            <span className="text-[#c084fc]">export const</span> <span className="text-[#7dd3fc]">{group.name}</span>{" "}
            <span className="text-[#93a9cf]">= [</span>
          </p>
          <div className="hidden border-r border-blue-300/10 md:block" aria-hidden="true" />
          <div className="my-4 grid min-w-0 grid-cols-1 px-5 md:px-6">
            {/* Hidden copies of every group reserve the tallest group's height on desktop. */}
            {services.map((tab) => (
              <div key={`size-${tab.file}`} aria-hidden="true" className={`invisible hidden md:grid ${gridClass}`}>
                {tab.items.map((item) => (
                  <div key={item.fn} className="relative border p-5">
                    <ServiceBody item={item} />
                  </div>
                ))}
              </div>
            ))}
            <div key={group.file} className={`grid ${gridClass}`}>
              {group.items.map((item, index) => {
                const pose = motion[index]
                return (
                  <article
                    key={item.fn}
                    data-service={pose.kind}
                    style={{ "--fan-x": pose.fanX, "--i": index }}
                    className="relative rounded-[14px] border border-blue-300/15 bg-blue-500/[0.05] p-5 hover:border-sky-400/40 hover:bg-blue-500/[0.09]"
                  >
                    <ServiceBody item={item} />
                  </article>
                )
              })}
            </div>
          </div>
          <span className="hidden border-r border-blue-300/10 pr-3 pb-6 text-right font-mono text-xs leading-5 text-[#6f86ad] md:block">
            02
          </span>
          <p className="px-5 pb-6 font-mono text-[13px] leading-5 text-[#93a9cf]">];</p>
        </div>
      </EditorWindow>
    </section>
  )
}
