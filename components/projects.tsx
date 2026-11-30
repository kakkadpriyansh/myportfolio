"use client"

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { FiGithub, FiExternalLink, FiStar, FiGlobe, FiShoppingCart, FiLayers, FiCpu, FiDatabase, FiPhone, FiHeart, FiMonitor, FiShoppingBag, FiHome, FiBookOpen, FiBriefcase, FiPackage, FiSmartphone, FiPhoneCall, FiMaximize2, FiX, FiChevronLeft, FiChevronRight, FiImage } from "react-icons/fi"

gsap.registerPlugin(ScrollTrigger)

type IC = ComponentType<{ className?: string }>
const GithubIcon       = FiGithub       as IC
const ExternalLinkIcon = FiExternalLink as IC
const StarIcon         = FiStar         as IC
const ExpandIcon       = FiMaximize2    as IC
const CloseIcon        = FiX            as IC
const PrevIcon         = FiChevronLeft  as IC
const NextIcon         = FiChevronRight as IC
const ImageIcon        = FiImage        as IC

type Project = {
  title:       string
  subtitle:    string
  description: string
  images:      string[]
  tech:        string[]
  category:    string
  color:       string
  accentRgb:   string
  Icon:        IC
  link?:       string
  github?:     string
  featured?:   boolean
}

const projects: Project[] = [
  {
    title:       "Biloak",
    subtitle:    "Real-Time Diamond Jewellery Configurator",
    description: "I architected and built the full stack for an Italian fine-jewellery brand: a configurator that prices made-to-measure rings, bracelets, necklaces and earrings from 667,000+ live GIA-certified diamonds. I cut the daily price-list run from 3h 10m to under 3 minutes with in-memory processing, wrote a min-cost max-flow algorithm so each certified stone is used only once at the lowest cost, and raised priced configurations from ~45% to 80%+. Also built EU VAT for 27 countries, 5 languages, a supplier reservation API and an admin price-audit dashboard.",
    images:      [
      "/images/biloak/screenshot-1.png",
      "/images/biloak/screenshot-2.png",
      "/images/biloak/screenshot-3.png",
      "/images/biloak/screenshot-4.png",
      "/images/biloak/screenshot-5.png",
    ],
    tech:        ["Next.js 15", "TypeScript", "Node.js", "MariaDB", "Algorithms", "i18n", "Stripe"],
    category:    "E-commerce",
    color:       "from-amber-500 to-yellow-600",
    accentRgb:   "234,179,8",
    Icon:        FiShoppingBag as IC,
    link:        "https://next.biloak.com",
    featured:    true,
  },
  {
    title:       "CallUp AI",
    subtitle:    "Enterprise Agentic AI Voice Platform",
    description: "I built a multi-tenant SaaS where businesses get human-like AI voice agents that answer calls 24/7, with RAG-powered knowledge bases, multilingual conversations, real-time appointment booking, smart call transfers, post-call AI analysis, call recording, SMS/email automation and Stripe subscription billing. I kept voice latency low with Node.js streaming, Redis caching and AWS EC2. It handles 1,000+ calls a day across restaurants, clinics, law firms, real estate and salons.",
    images:      ["/images/callupia/screenshot-1.png"],
    tech:        ["Next.js 14", "Node.js", "TypeScript", "MongoDB", "Redis", "Twilio", "Stripe", "AWS EC2"],
    category:    "AI / ML",
    color:       "from-violet-600 to-indigo-700",
    accentRgb:   "139,92,246",
    Icon:        FiPhone as IC,
    link:        "https://callupia.com/",
  },
  {
    title:       "Sales Dialer CRM",
    subtitle:    "Web, Android & Calling Platform for a Sales Call Centre",
    description: "As the sole developer (backend, web, mobile and deployment), I built a CRM for a ~15-agent outbound sales team that was calling from personal phones with no visibility. It has a 28-page Next.js dashboard and a 20-screen Flutter Android app on one Node.js backend. Features include click-to-call that never exposes the customer's number, a WebRTC softphone with hold, mute and transfer, push-woken incoming calls, SIM calls verified against call logs and recordings, a power dialer, and live listen/whisper/barge monitoring. It also has presence-aware escalation, concurrency-safe round-robin lead distribution, masked numbers with audit-logged reveals, geofenced sign-in, and 480 integration tests.",
    images:      [
      "/images/sales-dialer/screenshot-1.png",
      "/images/sales-dialer/screenshot-2.png",
      "/images/sales-dialer/screenshot-3.png",
      "/images/sales-dialer/screenshot-4.png",
      "/images/sales-dialer/screenshot-5.png",
    ],
    tech:        ["Node.js", "Express 5", "TypeScript", "MongoDB", "Next.js 16", "React 19", "Flutter", "WebRTC", "Firebase FCM", "Nginx", "PM2"],
    category:    "Enterprise",
    color:       "from-sky-500 to-blue-700",
    accentRgb:   "14,165,233",
    Icon:        FiPhoneCall as IC,
  },
  {
    title:       "ANS Square CRM",
    subtitle:    "Real Estate CRM & Field Sales Platform",
    description: "I built a CRM and field-operations suite for a real estate developer that replaced Excel sheets and WhatsApp chats. It covers Excel/CSV lead import with column mapping and round-robin assignment, a 7-stage pipeline, GPS-geofenced site visits and office attendance verified on the server, unit-level inventory with audit logs, a broker portal with client protection and automatic commissions, WhatsApp automation and Recharts dashboards, all behind role-based access control.",
    images:      [
      "/images/ans-square/screenshot-1.png",
      "/images/ans-square/screenshot-2.png",
      "/images/ans-square/screenshot-3.png",
      "/images/ans-square/screenshot-4.png",
    ],
    tech:        ["Next.js 14", "TypeScript", "MongoDB", "Tailwind CSS", "Recharts", "JWT"],
    category:    "Enterprise",
    color:       "from-blue-600 to-indigo-700",
    accentRgb:   "59,130,246",
    Icon:        FiHome as IC,
  },
  {
    title:       "Kevalam Education",
    subtitle:    "Online University Discovery Platform",
    description: "I built this platform from the ground up for a Gujarat admissions consultancy. Students compare up to 3 UGC-approved online universities on fees, NAAC grades, NIRF rankings, approvals and placements, then enquire through a one-time lead gate. I wrote a config-driven CRUD engine that powers a 20-module admin CMS, and cut the homepage from 1.1 MB to 218 KB by keeping heavy content on the server. The client now manages 21 universities and 52 courses without a developer.",
    images:      [
      "/images/kevalam/screenshot-1.png",
      "/images/kevalam/screenshot-2.png",
      "/images/kevalam/screenshot-3.png",
      "/images/kevalam/screenshot-4.png",
    ],
    tech:        ["Next.js 16", "React 19", "TypeScript", "MySQL", "Node.js"],
    category:    "Education",
    color:       "from-blue-500 to-sky-600",
    accentRgb:   "56,189,248",
    Icon:        FiBookOpen as IC,

    link:        "https://kevalameducation.com/",
  },
  {
    title:       "AvidExplorers",
    subtitle:    "Full Stack Travel Platform",
    description: "I built a travel platform for an adventure company running group trips and treks, with dynamic trip planning, rich media blogs and an admin dashboard for trips, events and bookings. I used Next.js SSR and MongoDB Atlas on AWS to keep image-heavy pages fast and SEO-friendly, reaching a 95 Lighthouse score. It is now the client's main lead-generation channel.",
    images:      [
      "/images/avid-explorers/screenshot-1.png",
      "/images/avid-explorers/screenshot-2.png",
      "/images/avid-explorers/screenshot-3.png",
      "/images/avid-explorers/screenshot-4.png",
    ],
    tech:        ["Next.js", "MongoDB", "Node.js", "AWS", "Tailwind"],
    category:    "Travel & Blog",
    color:       "from-cyan-500 to-blue-600",
    accentRgb:   "34,211,238",
    Icon:        FiGlobe as IC,
    link:        "https://avidexplorers.in/",
  },
  {
    title:       "Zeovus Group",
    subtitle:    "Global Corporate Portal",
    description: "I built the corporate website for a multinational group in wellness, food and consumer goods operating across the UK, India, Europe, the Middle East and Asia. I designed a modular system so each business division gets its own section under one brand, plus an interactive global footprint, investor and news pages, B2B partnership enquiries and an admin dashboard. It scores 99+ on Lighthouse performance.",
    images:      [
      "/images/zeovus/screenshot-1.jpg",
      "/images/zeovus/screenshot-2.png",
    ],
    tech:        ["Next.js", "TypeScript", "Tailwind CSS", "MySQL"],
    category:    "Enterprise",
    color:       "from-emerald-600 to-green-700",
    accentRgb:   "16,185,129",
    Icon:        FiBriefcase as IC,
    link:        "https://zeovus.com",
  },
  {
    title:       "Gauri Siddhivinayak Temple of Houston",
    subtitle:    "Community & Non-Profit Web Platform",
    description: "I built the website for a Houston-based Hindu temple (est. 2014) running a $3M capital campaign for a new temple in Needville, TX. It includes puja/service bookings with a flexible deposit-rules module, an events calendar, blog, photo gallery, priest pages and a Zelle donation flow. It handles 100+ bookings a month.",
    images:      [
      "/images/gaurisiddhi/ss-1.png",
      "/images/gaurisiddhi/ss-2.png",
      "/images/gaurisiddhi/ss-3.png",
    ],
    tech:        ["Next.js", "Lovable", "Zelle Integration", "CMS/Blog"],
    category:    "Social Impact",
    color:       "from-amber-500 to-orange-600",
    accentRgb:   "251,146,60",
    Icon:        FiHeart as IC,
    link:        "https://www.gaurisiddhivinayak.org/",
  },
  {
    title:       "happy-feet.in",
    subtitle:    "Modern E-commerce Solution",
    description: "I built a footwear e-commerce store with Razorpay payments, real-time sales analytics and a custom PostgreSQL CMS that updates inventory instantly from payment webhooks. It loads in under 1.8 seconds with a 98 Lighthouse score.",
    images:      [
      "/images/happy-feet/screenshot-1.png",
      "/images/happy-feet/screenshot-2.png",
      "/images/happy-feet/screenshot-3.png",
      "/images/happy-feet/screenshot-4.png",
      "/images/happy-feet/screenshot-5.png",
    ],
    tech:        ["Next.js", "Razorpay", "Analytics", "PostgreSQL"],
    category:    "E-commerce",
    color:       "from-violet-500 to-pink-600",
    accentRgb:   "139,92,246",
    Icon:        FiShoppingCart as IC,
    link:        "https://happy-feet.in/",
  },
  {
    title:       "Jeel Mobile",
    subtitle:    "Pre-owned Phone Store with WhatsApp Sales",
    description: "I built a mobile-first storefront for a retailer of certified pre-owned phones and laptops, with condition-grading badges, brand and spec filters, wishlist and sharing. Instead of a cart, I added one-click WhatsApp enquiries that send the exact device and condition to the seller, which made enquiries 4x faster. Includes an admin dashboard for stock and sales.",
    images:      [
      "/images/jeel-mobile/screenshot-1.png",
      "/images/jeel-mobile/screenshot-2.png",
    ],
    tech:        ["React", "TypeScript", "Tailwind CSS", "WhatsApp Integration"],
    category:    "E-commerce",
    color:       "from-emerald-500 to-teal-600",
    accentRgb:   "5,150,105",
    Icon:        FiSmartphone as IC,
    link:        "https://jeelmobile.com",
  },
  {
    title:       "BDVH Institute",
    subtitle:    "Mid Brain Activation — Marketing & Enrollment Website",
    description: "I built a conversion-focused website for a Mid Brain Activation institute in Ludhiana, presenting programs like memory enhancement, focus, blindfold reading and digital detox for students aged 5–20. It includes course pages, a franchise landing page, lead forms and Hindi/English content, and tripled the client's leads.",
    images:      [
      "/images/bdvh-static/ss-1.png",
      "/images/bdvh-static/ss-2.png",
      "/images/bdvh-static/ss-3.png",
      "/images/bdvh-static/ss-4.png",
    ],
    tech:        ["Next.js", "Tailwind CSS", "Franchise Landing Page"],
    category:    "Education",
    color:       "from-sky-500 to-cyan-600",
    accentRgb:   "14,165,233",
    Icon:        FiMonitor as IC,
    link:        "https://bdvh.prnexgen.in/",
  },
  {
    title:       "BDVH Platform",
    subtitle:    "Franchise Management System",
    description: "I built an enterprise platform for a training franchise network that automates student enrollments, multi-level commission payouts and certificate generation. When bulk certificates and payouts caused timeouts, I moved them into Redis + BullMQ background queues. It manages 1,000+ students with 99.9% uptime.",
    images:      [
      "/images/bdvh/screenshot-1.png",
      "/images/bdvh/screenshot-2.png",
      "/images/bdvh/screenshot-3.png",
    ],
    tech:        ["Next.js", "Redis", "BullMQ", "MongoDB"],
    category:    "Enterprise",
    color:       "from-emerald-500 to-teal-600",
    accentRgb:   "52,211,153",
    Icon:        FiLayers as IC,
    link:        "https://bdvh.prnexgen.in/",
  },
  {
    title:       "Zeovus Life",
    subtitle:    "B2B Nutraceutical & Cosmetics Catalog",
    description: "I built a B2B catalogue for a contract manufacturer with 800+ nutraceutical and cosmetic products across 19 categories, with instant search, filters by format and benefit, ingredient and packaging details, a sample and custom-formulation enquiry flow, and an admin panel to manage the catalogue.",
    images:      [
      "/images/zeovus-life/screenshot-1.png",
      "/images/zeovus-life/screenshot-2.png",
    ],
    tech:        ["Next.js 14", "TypeScript", "Tailwind CSS", "CMS"],
    category:    "Enterprise",
    color:       "from-lime-500 to-green-600",
    accentRgb:   "132,204,22",
    Icon:        FiPackage as IC,
    link:        "https://zeovuslife.com",
  },
  {
    title:       "PC Build Assistant",
    subtitle:    "AI-Powered Chatbot",
    description: "An intelligent conversational agent built with IBM Watson to guide users through custom PC builds, checking compatibility and optimizing for budget.",
    images:      ["/images/chatbot-interface.png"],
    tech:        ["IBM Watson", "Python", "NLP", "Flask"],
    category:    "AI / ML",
    color:       "from-orange-500 to-red-600",
    accentRgb:   "251,146,60",
    Icon:        FiCpu as IC,
  },
  {
    title:       "NGO Connect",
    subtitle:    "Volunteer Management",
    description: "A centralized platform connecting volunteers with NGOs, facilitating donation tracking, event management, and automated impact reporting.",
    images:      ["/images/ngo-management.png"],
    tech:        ["ASP.NET Core", "React", "Docker", "PostgreSQL"],
    category:    "Social Impact",
    color:       "from-indigo-500 to-blue-600",
    accentRgb:   "99,102,241",
    Icon:        FiDatabase as IC,
  },
]


const allCategories = ["All", ...Array.from(new Set(projects.map(p => p.category)))]

/* ── Full-screen gallery: shows every screenshot of a project ── */
function Lightbox({ project, start, onClose }: { project: Project; start: number; onClose: () => void }) {
  const [index, setIndex] = useState(start)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)
  const count = project.images.length

  const go = useCallback((step: number) => setIndex(i => (i + step + count) % count), [count])

  // Keyboard controls and page-scroll lock while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
    }
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      html.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [go, onClose])

  // Keep the active thumbnail in view
  useEffect(() => {
    const el = thumbsRef.current?.children[index] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }, [index])

  return createPortal(
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshots`}
      className="fixed inset-0 z-[10000] flex flex-col"
      style={{ background: "rgba(3,3,6,0.95)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-4" onClick={e => e.stopPropagation()}>
        <div className="min-w-0">
          <h3 className="text-white font-bold text-base sm:text-lg truncate">{project.title}</h3>
          <p className="text-xs text-gray-500">{index + 1} / {count}</p>
        </div>
        <div className="flex items-center gap-2">
          {project.link && project.link !== "#" && (
            <a href={project.link} target="_blank" rel="noreferrer" className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass text-sm text-white hover:text-cyan-400 transition-colors">
              <ExternalLinkIcon className="w-4 h-4" /> Live site
            </a>
          )}
          <button onClick={onClose} aria-label="Close" className="p-2.5 rounded-xl glass text-white hover:text-cyan-400 transition-colors">
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main image */}
      <div
        className="relative flex-1 min-h-0 mx-2 sm:mx-16"
        onClick={e => e.stopPropagation()}
        onTouchStart={e => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        <Image
          key={project.images[index]}
          src={project.images[index]}
          alt={`${project.title} screenshot ${index + 1}`}
          fill
          sizes="100vw"
          className="object-contain"
          priority
        />
        {count > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-0 sm:-left-14 top-1/2 -translate-y-1/2 p-3 rounded-full glass text-white hover:text-cyan-400 transition-colors">
              <PrevIcon className="w-6 h-6" />
            </button>
            <button onClick={() => go(1)} aria-label="Next image" className="absolute right-0 sm:-right-14 top-1/2 -translate-y-1/2 p-3 rounded-full glass text-white hover:text-cyan-400 transition-colors">
              <NextIcon className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail strip (scrolls sideways) */}
      {count > 1 && (
        <div ref={thumbsRef} className="flex gap-2 overflow-x-auto px-4 sm:px-8 py-4 justify-start sm:justify-center" onClick={e => e.stopPropagation()}>
          {project.images.map((img, i) => (
            <button
              key={img}
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              className="relative flex-shrink-0 w-24 h-14 sm:w-32 sm:h-20 rounded-lg overflow-hidden transition-all duration-300"
              style={{
                border: i === index ? `2px solid rgba(${project.accentRgb},1)` : "2px solid rgba(255,255,255,0.08)",
                opacity: i === index ? 1 : 0.5,
              }}
            >
              <Image src={img} alt="" fill sizes="128px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body,
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (index: number) => void }) {
  const [activeImg, setActiveImg] = useState(0)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (project.images.length <= 1) return
    const interval = setInterval(() => setActiveImg(i => (i + 1) % project.images.length), 3500)
    return () => clearInterval(interval)
  }, [project.images.length])

  return (
    <div
      className="project-card group relative rounded-2xl overflow-hidden"
      style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(10,10,15,0.8)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        {project.images.map((img, i) => (
          <Image
            key={img}
            src={img}
            alt={project.title}
            fill
            className={`object-cover object-top transition-all duration-1000 ${i === activeImg ? "opacity-100 scale-100" : "opacity-0 scale-110"}`}
          />
        ))}
        {/* Overlay on hover */}
        <div
          className={`absolute inset-0 z-10 flex items-center justify-center gap-3 transition-all duration-300 cursor-zoom-in ${hovered ? "opacity-100" : "opacity-0"}`}
          style={{ background: "rgba(5,5,5,0.82)" }}
          onClick={() => onOpen(activeImg)}
        >
          <button
            type="button"
            aria-label={`View all ${project.title} screenshots`}
            className="p-3 rounded-xl glass text-white hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform"
          >
            <ExpandIcon className="w-5 h-5" />
          </button>
          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-3 rounded-xl glass text-white hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform"
            >
              <ExternalLinkIcon className="w-5 h-5" />
            </a>
          )}
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-3 rounded-xl glass text-white hover:text-violet-400 transition-colors duration-200 hover:scale-110 transform"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          )}
        </div>

        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 mix-blend-overlay`} />

        {/* Photo count */}
        {project.images.length > 1 && (
          <span className="absolute bottom-2 right-2 z-[5] flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white/80" style={{ background: "rgba(0,0,0,0.55)" }}>
            <ImageIcon className="w-3 h-3" /> {project.images.length}
          </span>
        )}

        {/* Top gradient border */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 transition-opacity duration-300 group-hover:opacity-100 opacity-0"
          style={{ background: `linear-gradient(90deg, transparent, rgba(${project.accentRgb},0.8), transparent)` }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: `rgba(${project.accentRgb},0.8)` }}
          >
            {project.category}
          </span>
          <div
            className="p-1.5 rounded-lg"
            style={{ background: `rgba(${project.accentRgb},0.1)`, border: `1px solid rgba(${project.accentRgb},0.2)` }}
          >
            <span style={{ color: `rgba(${project.accentRgb},1)`, display: "flex" }}><project.Icon className="w-3.5 h-3.5" /></span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-1 group-hover:gradient-text-cyan transition-all duration-300">{project.title}</h3>
        <p className="text-sm font-medium mb-3" style={{ color: `rgba(${project.accentRgb},0.7)` }}>{project.subtitle}</p>
        <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-full text-xs font-medium text-gray-500"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom left border accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, rgba(${project.accentRgb},0.5), transparent)` }}
      />
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef  = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState("All")
  const [featuredImg, setFeaturedImg] = useState(0)
  const [gallery, setGallery] = useState<{ project: Project; index: number } | null>(null)
  const closeGallery = useCallback(() => setGallery(null), [])

  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter)

  // Auto-cycle featured project images
  useEffect(() => {
    if (projects[0].images.length <= 1) return
    const interval = setInterval(() => setFeaturedImg(i => (i + 1) % projects[0].images.length), 3500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 60, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top bottom-=80" },
      })
      const cards = gsap.utils.toArray(".project-card") as HTMLElement[]
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 80, opacity: 0, scale: 0.95, duration: 0.7,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top bottom-=60", toggleActions: "play none none reverse" },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="py-36 px-6 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div ref={headerRef} className="mb-16 relative">
          <span className="section-ghost-number select-none">03</span>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 section-label mb-2">
                <StarIcon className="w-3 h-3" />
                <span>Portfolio Showcase</span>
              </div>
              <h2 className="section-heading text-white">
                Featured{" "}
                <span className="gradient-text-cyan">Projects</span>
              </h2>
              <p className="text-gray-500 mt-3 text-base max-w-lg">
                15 production projects for clients in India, the USA and Europe: SaaS, CRMs, e-commerce, AI and more. Click any project to see all its screenshots.
              </p>
            </div>
          </div>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
              style={
                filter === cat
                  ? { background: "linear-gradient(135deg, rgb(34,211,238), rgb(139,92,246))", color: "#000" }
                  : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.07)" }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Featured Project (first in list when All) ── */}
        {filter === "All" && projects[0] && (
          <div className="mb-8 project-card group relative rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(10,10,15,0.8)" }}>
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <button
                type="button"
                aria-label={`View all ${projects[0].title} screenshots`}
                onClick={() => setGallery({ project: projects[0], index: featuredImg })}
                className="relative h-72 md:h-auto overflow-hidden cursor-zoom-in text-left"
              >
                {projects[0].images.map((img, i) => (
                  <Image key={img} src={img} alt={projects[0].title} fill className={`object-cover object-top transition-all duration-1000 ${i === featuredImg ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />
                ))}
                <div className={`absolute inset-0 bg-gradient-to-r ${projects[0].color} opacity-10 mix-blend-overlay`} />
                <span className="absolute bottom-3 right-3 z-[5] flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white opacity-80 group-hover:opacity-100 transition-opacity" style={{ background: "rgba(0,0,0,0.6)" }}>
                  <ExpandIcon className="w-3.5 h-3.5" /> View all {projects[0].images.length} screenshots
                </span>
              </button>

              {/* Content */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background: `rgba(${projects[0].accentRgb},0.15)`, color: `rgba(${projects[0].accentRgb},1)`, border: `1px solid rgba(${projects[0].accentRgb},0.25)` }}
                  >
                    <span className="inline-flex items-center gap-1"><StarIcon className="w-3 h-3" /> Featured</span>
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{projects[0].category}</span>
                </div>
                <h2 className="text-3xl font-black text-white mb-2">{projects[0].title}</h2>
                <p className="text-base font-semibold mb-4" style={{ color: `rgba(${projects[0].accentRgb},0.8)` }}>{projects[0].subtitle}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{projects[0].description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[0].tech.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-medium text-gray-400" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}>{t}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {projects[0].link && projects[0].link !== "#" && (
                    <a href={projects[0].link} target="_blank" rel="noreferrer" className="btn-primary text-sm py-2.5 px-5">
                      <ExternalLinkIcon className="w-4 h-4" /> View Project
                    </a>
                  )}
                  {projects[0].github && projects[0].github !== "#" && (
                    <a href={projects[0].github} target="_blank" rel="noreferrer" className="btn-secondary text-sm py-2.5 px-5">
                      <GithubIcon className="w-4 h-4" /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Projects Grid ── */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {(filter === "All" ? filtered.slice(1) : filtered).map((project, i) => (
            <ProjectCard key={project.title} project={project} onOpen={index => setGallery({ project, index })} />
          ))}
        </div>
      </div>

      {gallery && <Lightbox project={gallery.project} start={gallery.index} onClose={closeGallery} />}
    </section>
  )
}
