"use client"

import { useEffect, useRef, type ComponentType } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  FiMonitor, FiLayers, FiGrid, FiShoppingBag, FiCpu, FiSmartphone,
  FiMessageCircle, FiArrowRight, FiCheckCircle,
} from "react-icons/fi"

gsap.registerPlugin(ScrollTrigger)

type IC = ComponentType<{ className?: string }>
const MessageIcon = FiMessageCircle as IC
const ArrowIcon   = FiArrowRight    as IC
const CheckIcon   = FiCheckCircle   as IC

type Service = {
  Icon:      IC
  title:     string
  desc:      string
  points:    string[]
  proof:     string
  accentRgb: string
}

const services: Service[] = [
  {
    Icon: FiMonitor as IC,
    title: "Web Apps & Business Websites",
    desc: "Fast, SEO-ready websites and web apps that turn visitors into enquiries.",
    points: ["Next.js & React", "90+ Lighthouse scores", "Admin CMS so you can edit content"],
    proof: "Kevalam Education · Zeovus Group",
    accentRgb: "34,211,238",
  },
  {
    Icon: FiLayers as IC,
    title: "SaaS Products & MVPs",
    desc: "From idea to a launch-ready product with accounts, roles and billing.",
    points: ["Multi-tenant architecture", "Stripe subscriptions", "Dashboards & analytics"],
    proof: "CallUp AI",
    accentRgb: "139,92,246",
  },
  {
    Icon: FiGrid as IC,
    title: "CRM, ERP & Admin Dashboards",
    desc: "Custom software that replaces Excel sheets and WhatsApp chats with one system.",
    points: ["Lead pipelines & auto-assignment", "Role-based access & audit logs", "Reports, exports & automation"],
    proof: "ANS Square CRM · Sales Dialer CRM · BDVH",
    accentRgb: "52,211,153",
  },
  {
    Icon: FiShoppingBag as IC,
    title: "E-commerce & Product Configurators",
    desc: "Online stores and live-price configurators built for speed and sales.",
    points: ["Razorpay / Stripe payments", "Inventory & order management", "Multi-language & tax/VAT"],
    proof: "Biloak · happy-feet.in · Jeel Mobile",
    accentRgb: "234,179,8",
  },
  {
    Icon: FiCpu as IC,
    title: "AI Voice Agents & Automation",
    desc: "AI that answers calls, books appointments and follows up, 24/7.",
    points: ["RAG knowledge bases", "Twilio calling & call analysis", "WhatsApp, SMS & email automation"],
    proof: "CallUp AI · Sales Dialer CRM",
    accentRgb: "244,114,182",
  },
  {
    Icon: FiSmartphone as IC,
    title: "Android Apps & Cloud Deployment",
    desc: "Flutter Android apps and reliable hosting on GCP, AWS or your own VPS.",
    points: ["Flutter, WebRTC & push notifications", "Nginx, PM2, SSL & CI/CD", "Google Cloud certified"],
    proof: "Sales Dialer CRM",
    accentRgb: "56,189,248",
  },
]

const steps = [
  { title: "Free discovery call", desc: "We talk through your idea, users and goals." },
  { title: "Clear scope & quote", desc: "A written plan with timeline and fixed price." },
  { title: "Weekly demos", desc: "You see real progress every week, not just at the end." },
  { title: "Launch & support", desc: "Deployment, handover and help after go-live." },
]

const trust = [
  "15+ production projects shipped",
  "Clients in India, the USA & Italy",
  "Google Cloud certified engineer",
  "You own 100% of the code",
]

const START_PROJECT_URL =
  "https://wa.me/917984079603?text=" +
  encodeURIComponent("Hi Priyansh, I'd like to discuss a project.")

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 60, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top bottom-=80" },
      })
      const cards = gsap.utils.toArray(".service-card") as HTMLElement[]
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 60, opacity: 0, duration: 0.7, delay: (i % 3) * 0.08, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top bottom-=60", toggleActions: "play none none reverse" },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-36 px-6 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.05) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div ref={headerRef} className="mb-16 relative">
          <span className="section-ghost-number select-none">02</span>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="section-label">What I Build</div>
              <h2 className="section-heading text-white mt-2">
                Services for{" "}
                <span className="gradient-text-cyan">your business</span>
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl text-base">
                I take projects from idea to launch: design, frontend, backend, database and deployment, handled by one developer who owns the result.
              </p>
            </div>
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-primary self-start md:self-auto">
              <MessageIcon className="w-5 h-5" /> Start a Project
            </a>
          </div>
        </div>

        {/* ── Service cards ── */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
          {services.map(s => (
            <div
              key={s.title}
              className="service-card group relative rounded-2xl p-7 flex flex-col transition-all duration-500 hover:-translate-y-1"
              style={{ background: "rgba(10,10,15,0.8)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, rgba(${s.accentRgb},0.8), transparent)` }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `rgba(${s.accentRgb},0.1)`, border: `1px solid rgba(${s.accentRgb},0.25)`, color: `rgb(${s.accentRgb})` }}
              >
                <s.Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">{s.desc}</p>
              <ul className="space-y-2 mb-5 flex-1">
                {s.points.map(p => (
                  <li key={p} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="mt-0.5 flex-shrink-0" style={{ color: `rgb(${s.accentRgb})` }}><CheckIcon className="w-4 h-4" /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="uppercase tracking-wider font-semibold" style={{ color: `rgba(${s.accentRgb},0.8)` }}>Built before: </span>
                {s.proof}
              </p>
            </div>
          ))}
        </div>

        {/* ── How I work ── */}
        <div className="rounded-2xl p-8 md:p-10 relative overflow-hidden" style={{ background: "rgba(10,10,15,0.85)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.5), rgba(139,92,246,0.5), transparent)" }} />
          <h3 className="text-xl font-bold text-white mb-8">How we'll work together</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                <span className="text-3xl font-black gradient-text-cyan">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="text-base font-bold text-white mt-2 mb-1">{step.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {trust.map(t => (
                <span key={t} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="text-emerald-400"><CheckIcon className="w-4 h-4" /></span> {t}
                </span>
              ))}
            </div>
            <a href="#projects" className="btn-secondary self-start lg:self-auto whitespace-nowrap">
              See my work <ArrowIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
