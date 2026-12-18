import { useState } from "react"
import { Check, Copy, Download, LoaderCircle, MapPin } from "lucide-react"
import { contact, profile } from "../../data/portfolioData"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"
import EditorWindow from "../ui/EditorWindow"

const empty = { name: "", email: "", subject: "", message: "" }
const fields = [
  ["name", "Name", "text"],
  ["email", "Email", "email"],
  ["subject", "Subject", "text"],
]

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = "Name is required."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email."
  if (!values.subject.trim()) errors.subject = "Subject is required."
  if (values.message.trim().length < 10) errors.message = "Message should be at least 10 characters."
  return errors
}

const inputClass =
  "mt-1 w-full rounded-md border border-white/10 bg-ink px-3 py-2 font-sans text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-sky-400/60"

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle")
  const [banner, setBanner] = useState("")
  const [copied, setCopied] = useState(false)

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
    setStatus("loading")
    setBanner("")
    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error("Request failed")
      setStatus("success")
      setBanner("Message sent. I'll get back to you soon.")
      setValues(empty)
    } catch {
      setStatus("error")
      setBanner(`Couldn't send that. Email ${profile.email} instead.`)
    }
  }

  function onKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault()
      event.currentTarget.requestSubmit()
    }
  }

  const cards = [
    { label: "Location", value: profile.location, icon: <MapPin className="h-3.5 w-3.5" /> },
    {
      label: "GitHub",
      value: profile.githubLabel,
      href: profile.github,
      icon: <GithubIcon className="h-3.5 w-3.5" />,
    },
    {
      label: "LinkedIn",
      value: profile.linkedinLabel,
      href: profile.linkedin,
      icon: <LinkedinIcon className="h-3.5 w-3.5" />,
    },
    {
      label: "Résumé",
      value: "Download PDF",
      href: profile.resume,
      download: true,
      icon: <Download className="h-3.5 w-3.5" />,
    },
  ]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mx-auto mb-6 max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{contact.heading}</h2>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-panel py-1 pl-3 pr-1">
          <a href={`mailto:${profile.email}`} className="font-mono text-sm text-sky-300">
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </header>

      <EditorWindow file="contact.tsx" secondary="fred.ts" badge="ready" bodyClassName="p-4 sm:p-6">
        <form onSubmit={onSubmit} onKeyDown={onKeyDown} noValidate className="grid grid-cols-[auto_1fr] gap-x-4">
          <span className="pt-1 font-mono text-xs text-slate-600">01</span>
          <p className="pt-1 font-mono text-xs text-slate-500">
            <span className="text-sky-300">const</span> message = {"{"}
          </p>

          {fields.map(([key, label, type], index) => (
            <div key={key} className="contents">
              <span className="pt-3 font-mono text-xs text-slate-600">{String(index + 2).padStart(2, "0")}</span>
              <label className="block pt-2">
                <span className="font-mono text-xs text-blue-300">{key}</span>
                <input
                  className={inputClass}
                  type={type}
                  name={key}
                  autoComplete={key === "subject" ? "off" : key}
                  placeholder={label}
                  value={values[key]}
                  aria-invalid={Boolean(errors[key])}
                  onChange={(event) => update(key, event.target.value)}
                />
                {errors[key] ? <span className="mt-1 block text-xs text-rose-300">{errors[key]}</span> : null}
              </label>
            </div>
          ))}

          <span className="pt-3 font-mono text-xs text-slate-600">05</span>
          <label className="block pt-2">
            <span className="font-mono text-xs text-blue-300">message</span>
            <textarea
              className={`${inputClass} min-h-32 resize-y`}
              name="message"
              placeholder="What are you building?"
              value={values.message}
              aria-invalid={Boolean(errors.message)}
              onChange={(event) => update("message", event.target.value)}
            />
            {errors.message ? <span className="mt-1 block text-xs text-rose-300">{errors.message}</span> : null}
          </label>

          <span className="pt-3 font-mono text-xs text-slate-600">06</span>
          <p className="pt-3 font-mono text-xs text-slate-500">{"}"};</p>

          <span className="pt-3 font-mono text-xs text-slate-600">07</span>
          <div className="pt-3">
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
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center gap-2 rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-400 disabled:cursor-wait disabled:opacity-70"
            >
              {status === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
              {status === "loading" ? "Sending..." : "Send message"}
            </button>
            <p className="mt-2 font-mono text-[11px] text-slate-500">Cmd/Ctrl + Enter</p>
          </div>
        </form>
      </EditorWindow>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const body = (
            <>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-slate-500">
                <span className="text-sky-400">{card.icon}</span>
                {card.label}
              </span>
              <span className="mt-1 block truncate text-sm text-slate-200">{card.value}</span>
            </>
          )
          const className = "block rounded-lg border border-white/10 bg-panel px-3 py-3 transition hover:border-sky-400/40"
          return card.href ? (
            <a
              key={card.label}
              href={card.href}
              download={card.download || undefined}
              target={card.download ? undefined : "_blank"}
              rel={card.download ? undefined : "noreferrer"}
              className={className}
            >
              {body}
            </a>
          ) : (
            <div key={card.label} className={className}>
              {body}
            </div>
          )
        })}
      </div>
    </section>
  )
}
