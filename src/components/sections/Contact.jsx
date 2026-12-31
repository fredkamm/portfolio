import { useEffect, useRef, useState } from "react"
import { Check, Copy, Download, LoaderCircle, Mail, MapPin, Send } from "lucide-react"
import { contact, profile } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"
import EditorWindow from "../ui/EditorWindow"

const platform = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent
const sendKey = /mac|iphone|ipad|ipod/i.test(platform) ? "⌘" : "Ctrl"

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
const TURNSTILE_WIDTH = 300
let turnstileLoading = null

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (turnstileLoading) return turnstileLoading
  turnstileLoading = new Promise((resolve, reject) => {
    let script = document.querySelector(`script[src="${TURNSTILE_SRC}"]`)
    if (!script) {
      script = document.createElement("script")
      script.src = TURNSTILE_SRC
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject()))
    script.addEventListener("error", () => reject())
  })
  return turnstileLoading
}

const empty = { name: "", email: "", subject: "", message: "" }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = "Name is required."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email."
  if (!values.subject.trim()) errors.subject = "Subject is required."
  if (values.message.trim().length < 10) errors.message = "Message should be at least 10 characters."
  return errors
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-blue-300/15 bg-[#081226] px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400/50"

const cards = [
  { label: "Location", value: "Pennsylvania", icon: MapPin },
  { label: "GitHub", value: "fredkamm", href: profile.github, icon: GithubIcon },
  { label: "LinkedIn", value: "Fred Kamm", href: profile.linkedin, icon: LinkedinIcon },
  { label: "Résumé", value: "Download PDF", href: profile.resume, download: true, icon: Download },
]

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle")
  const [banner, setBanner] = useState("")
  const [copied, setCopied] = useState(false)
  const [token, setToken] = useState("")
  const [checkFailed, setCheckFailed] = useState(false)
  const [checkScale, setCheckScale] = useState(1)
  const [showCheck, setShowCheck] = useState(false)
  const checkFrameRef = useRef(null)
  const checkRef = useRef(null)
  const widgetRef = useRef(null)
  const sendingRef = useRef(false)

  useEffect(() => {
    let cancelled = false
    const clearToken = () => setToken("")
    const fail = () => {
      if (cancelled) return
      setToken("")
      setCheckFailed(true)
    }

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !checkRef.current) return
        widgetRef.current = turnstile.render(checkRef.current, {
          sitekey: contact.turnstileSiteKey,
          theme: "dark",
          size: "flexible",
          action: "contact",
          appearance: "interaction-only",
          callback: (value) => {
            setToken(value)
            setCheckFailed(false)
          },
          "expired-callback": clearToken,
          "timeout-callback": clearToken,
          "error-callback": fail,
          "before-interactive-callback": () => setShowCheck(true),
          "after-interactive-callback": () => setShowCheck(false),
        })
      })
      .catch(fail)

    return () => {
      cancelled = true
      if (widgetRef.current != null) {
        window.turnstile?.remove(widgetRef.current)
        widgetRef.current = null
      }
      setToken("")
      setShowCheck(false)
    }
  }, [])

  // Turnstile's flexible widget is at least 300px wide, so shrink it to fit narrow screens.
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect
      if (width > 0) setCheckScale(Math.min(1, width / TURNSTILE_WIDTH))
    })
    observer.observe(checkFrameRef.current)
    return () => observer.disconnect()
  }, [])

  function update(key, value) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    if (status !== "loading") {
      setStatus("idle")
      setBanner("")
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  async function onSubmit(event) {
    event.preventDefault()
    if (sendingRef.current) return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus("error")
      setBanner("Check the highlighted fields.")
      return
    }
    if (!contact.formEndpoint) {
      setStatus("error")
      setBanner(`Form endpoint is not set. Email ${profile.email} instead.`)
      return
    }
    if (!token) {
      setStatus("error")
      setBanner(
        checkFailed
          ? `The security check couldn't load. Email ${profile.email} instead.`
          : "Please wait for the security check to finish, then try again.",
      )
      return
    }
    sendingRef.current = true
    setStatus("loading")
    setBanner("")
    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, "cf-turnstile-response": token }),
      })
      if (!response.ok) throw new Error("Request failed")
      setStatus("success")
      setBanner("Message sent. I'll get back to you soon.")
      setValues(empty)
    } catch {
      setStatus("error")
      setBanner(`Couldn't send that. Email ${profile.email} instead.`)
    } finally {
      sendingRef.current = false
      setToken("")
      if (widgetRef.current != null) window.turnstile?.reset(widgetRef.current)
    }
  }

  function onKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault()
      event.currentTarget.requestSubmit()
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
      <header className="mx-auto max-w-[780px] text-center">
        <p className="font-mono text-xs tracking-wide text-sky-400">// Contact</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Have an idea?
          <span className="mt-1 block text-sky-400">Let’s talk about it.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-[#8fa6cc]">
          Send a message below or email me directly. I&apos;ll get back to you.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-300/15 bg-[#081226] py-1.5 pl-3 pr-1.5">
          <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <a href={`mailto:${profile.email}`} className="font-mono text-sm text-slate-200">
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1 rounded-full bg-blue-500 px-3 py-1 text-xs font-medium text-white transition hover:bg-blue-400"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </header>

      <div className="mx-auto mt-8 max-w-[780px]">
        <EditorWindow
          data-contact-window
          variant="contact"
          file="contact.tsx"
          secondary="fred.ts"
          status="ready"
          footer={
            <>
              <span>
                <span className="mr-1.5 text-sky-400">&lt;/&gt;</span>
                contact.tsx
              </span>
              <span>UTF-8 · TypeScript React</span>
            </>
          }
        >
          <form onSubmit={onSubmit} onKeyDown={onKeyDown} noValidate className="grid grid-cols-[54px_1fr] py-6">
            <span data-contact-line style={{ "--i": 0 }} className="pr-3 text-right font-mono text-xs leading-5 text-[#6f86ad]">01</span>
            <p data-contact-line style={{ "--i": 0 }} className="pr-5 font-mono text-[13px] italic leading-5 text-[#5b74a0] md:pr-6">
              // Fill in the form and hit send
            </p>

            <span data-contact-line style={{ "--i": 1 }} className="mt-4 pr-3 text-right font-mono text-xs leading-5 text-[#6f86ad]">02</span>
            <p data-contact-line style={{ "--i": 1 }} className="mt-4 pr-5 font-mono text-[13.5px] leading-5 md:pr-6">
              <span className="text-[#c084fc]">const</span> <span className="text-[#7dd3fc]">message</span>{" "}
              <span className="text-[#93a9cf]">= {"{"}</span>
            </p>

            <span data-contact-line style={{ "--i": 2 }} className="mt-4 pr-3 text-right font-mono text-xs text-[#6f86ad]">03</span>
            <div data-contact-line style={{ "--i": 2 }} className="mt-4 grid gap-4 pr-5 sm:grid-cols-2 md:pr-6">
              <label>
                <span className="font-mono text-xs text-[#c084fc]">name:</span>
                <input
                  className={inputClass}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name ? <span className="mt-1 block text-xs text-rose-300">{errors.name}</span> : null}
              </label>
              <label>
                <span className="font-mono text-xs text-[#c084fc]">email:</span>
                <input
                  className={inputClass}
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Your email"
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(event) => update("email", event.target.value)}
                />
                {errors.email ? <span className="mt-1 block text-xs text-rose-300">{errors.email}</span> : null}
              </label>
            </div>

            <span data-contact-line style={{ "--i": 3 }} className="mt-4 pr-3 text-right font-mono text-xs text-[#6f86ad]">04</span>
            <label data-contact-line style={{ "--i": 3 }} className="mt-4 block pr-5 md:pr-6">
              <span className="font-mono text-xs text-[#c084fc]">subject:</span>
              <input
                className={inputClass}
                type="text"
                name="subject"
                autoComplete="off"
                placeholder="Subject"
                value={values.subject}
                aria-invalid={Boolean(errors.subject)}
                onChange={(event) => update("subject", event.target.value)}
              />
              {errors.subject ? <span className="mt-1 block text-xs text-rose-300">{errors.subject}</span> : null}
            </label>

            <span data-contact-line style={{ "--i": 4 }} className="mt-4 pr-3 text-right font-mono text-xs text-[#6f86ad]">05</span>
            <label data-contact-line style={{ "--i": 4 }} className="mt-4 block pr-5 md:pr-6">
              <span className="font-mono text-xs text-[#c084fc]">message:</span>
              <textarea
                className={`${inputClass} min-h-32 resize-y`}
                name="message"
                placeholder="Your message"
                value={values.message}
                aria-invalid={Boolean(errors.message)}
                onChange={(event) => update("message", event.target.value)}
              />
              {errors.message ? <span className="mt-1 block text-xs text-rose-300">{errors.message}</span> : null}
            </label>

            <span data-contact-line style={{ "--i": 5 }} className="mt-4 pr-3 text-right font-mono text-xs leading-5 text-[#6f86ad]">06</span>
            <p data-contact-line style={{ "--i": 5 }} className="mt-4 pr-5 font-mono text-[13.5px] leading-5 text-[#93a9cf] md:pr-6">{"};"}</p>

            <span data-contact-line style={{ "--i": 6 }} className="mt-5 pr-3 text-right font-mono text-xs text-[#6f86ad]">07</span>
            <div data-contact-line style={{ "--i": 6 }} className="mt-5 pr-5 md:pr-6">
              {banner ? (
                <p
                  role="status"
                  className={`mb-3 rounded-md border px-3 py-2 text-sm ${
                    status === "success"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                      : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                  }`}
                >
                  {banner}
                </p>
              ) : null}
              <div ref={checkFrameRef} className={`${showCheck ? "mb-3 " : ""}w-full max-w-[300px] [contain:inline-size]`}>
                <div
                  ref={checkRef}
                  style={checkScale < 1 ? { width: TURNSTILE_WIDTH, zoom: checkScale } : undefined}
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-blue-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-4px_rgba(14,165,233,0.45)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === "loading" ? "Sending..." : "Send message"}
                </button>
                <p className="hidden font-mono text-[11px] text-[#6f86ad] md:block">{sendKey} + Enter to send</p>
              </div>
            </div>
          </form>
        </EditorWindow>

        <div data-contact-cards className="mt-5 grid grid-cols-2 gap-3.5 md:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon
            const body = (
              <>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-300/20 bg-blue-500/15 text-sky-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5b74a0]">
                    {card.label}
                  </span>
                  <span className="mt-0.5 block whitespace-nowrap text-[13px] text-slate-200">{card.value}</span>
                </span>
              </>
            )
            const className =
              "flex items-center gap-2.5 rounded-xl border border-blue-300/15 bg-[#081226]/90 px-3 py-3.5 transition hover:border-sky-400/40"
            return card.href ? (
              <a
                key={card.label}
                data-contact-card
                style={{ "--i": index }}
                href={card.href}
                download={card.download || undefined}
                target={card.download ? undefined : "_blank"}
                rel={card.download ? undefined : "noreferrer"}
                className={className}
              >
                {body}
              </a>
            ) : (
              <div key={card.label} data-contact-card style={{ "--i": index }} className={className}>
                {body}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
