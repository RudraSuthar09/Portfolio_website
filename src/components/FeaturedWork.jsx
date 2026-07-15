import { useEffect, useRef, useState } from 'react'
import { FiGithub, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import Reveal from './ui/Reveal'

/* TODO: fill in `repo`, `demo`, and `liveUrl` for each project — they are placeholders for now.
   `liveUrl` is the deployed site embedded as a live mini-preview in the card. */
const PROJECTS = [
  {
    name: 'FutureLens',
    category: 'AI-Powered Predictive Forecasting Platform',
    summary:
      'Two-agent AI workflow (Groq + Gemini) for forecast explanations, SHAP explainability, and 4 scenario simulation modes.',
    stack: ['Python', 'Prophet', 'LightGBM', 'SHAP', 'FastAPI', 'Streamlit'],
    repo: 'https://github.com/RudraSuthar09/FutureLens',
    demo: 'https://futurelens.streamlit.app/',
    liveUrl: 'https://futurelens.streamlit.app/',
    // Streamlit's ?embed=true strips its top/bottom chrome for a cleaner preview.
    embedUrl: 'https://futurelens.streamlit.app/?embed=true',
  },
  {
    name: 'Kashvi',
    category: 'Full-Stack E-Commerce Platform',
    summary:
      'Complete customer and admin platform backed by 12+ REST APIs, with payments wired through Razorpay.',
    stack: ['React.js', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    repo: 'https://github.com/RudraSuthar09/KASHVI-CREATION',
    demo: 'https://www.kashvicreations.me/',
    liveUrl: 'https://www.kashvicreations.me/',
    // Render backend that sleeps when idle — warm it so the storefront loads data.
    // /api/shop/products/get is a public GET that returns 200 (VITE_API_BASE_URL).
    warmUrls: ['https://kashvi-creation-cekt.onrender.com/api/shop/products/get'],
  },
  {
    name: 'Flipkart Gridlock',
    category: 'AI Traffic Violation Prediction',
    summary:
      'Bengaluru parking-violation heatmaps with two LightGBM engines (Poisson count + Tweedie severity) to rank and target enforcement zones.',
    stack: ['Python', 'FastAPI', 'LightGBM', 'JavaScript', 'Pandas', 'Cloud Run'],
    repo: 'https://github.com/RudraSuthar09/Flipkart_Gridlock',
    demo: 'https://frontend-grid-380107538485.us-central1.run.app/',
    liveUrl: 'https://frontend-grid-380107538485.us-central1.run.app/',
  },
  {
    name: 'Adani Energy Dashboard',
    category: 'Multi-Agent AI Forecasting Dashboard',
    summary:
      'Multi-agent energy forecasting dashboard — 3rd place at the PowerMind Hackathon among 500+ participants.',
    stack: ['Python', 'LightGBM', 'Next.js', 'Scikit-learn', 'Gemini', 'Groq'],
    repo: 'https://github.com/RudraSuthar09/Zerogravity_energy_forecasting',
    demo: 'https://zerogravity-energy-forecasting-gw3c.vercel.app/',
    liveUrl: 'https://zerogravity-energy-forecasting-gw3c.vercel.app/',
    // Render backend that sleeps when idle — warm it so the dashboard loads data.
    warmUrls: ['https://zerogravity-energy-forecasting.onrender.com/health'],
  },
]

/* Native site width the iframe is rendered at before being scaled down.
   1440 × 900 keeps the 16:10 ratio the card box already uses. */
const PREVIEW_WIDTH = 1440
const PREVIEW_HEIGHT = 900
/* If the iframe hasn't fired onLoad within this window, assume it's blocked
   (X-Frame-Options / CSP) and fall back to the placeholder. Kept generous so a
   cold-starting Render/Streamlit site still gets a chance to wake and render. */
const LOAD_TIMEOUT_MS = 15000

/* Free-tier hosts (Render, Streamlit Community Cloud) spin the app down when
   idle, so the first visit hits a slow cold start. Ping every live URL on mount
   and on an interval to keep them warm while someone has the portfolio open. */
const WAKE_INTERVAL_MS = 10 * 60 * 1000

function pingSites(urls) {
  urls.forEach((url) => {
    // no-cors: the response is opaque (unreadable) but the request still reaches
    // the server and wakes it. Any failure here is harmless, so swallow it.
    fetch(url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {})
  })
}

function LivePreview({ url, name }) {
  const containerRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [scale, setScale] = useState(PREVIEW_WIDTH ? 0.25 : 1)

  const hasUrl = Boolean(url) && url !== 'TODO_ADD_LIVE_URL'
  const showPlaceholder = !inView || !hasUrl || failed || !loaded

  // Lazy-load: only mount the iframe once the card scrolls near the viewport.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Scale the fixed 1440-wide render down to whatever width the card is,
  // so we get a true mini preview rather than a cropped, zoomed-in view.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined
    const update = () => setScale(el.clientWidth / PREVIEW_WIDTH)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Fallback: if onLoad never fires, treat the embed as blocked.
  useEffect(() => {
    if (!inView || !hasUrl || loaded) return undefined
    const timer = setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [inView, hasUrl, loaded])

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {inView && hasUrl && !failed && (
        <iframe
          src={url}
          title={`${name} live preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          scrolling="no"
          onLoad={() => setLoaded(true)}
          className="absolute left-0 top-0 origin-top-left border-0"
          style={{
            width: `${PREVIEW_WIDTH}px`,
            height: `${PREVIEW_HEIGHT}px`,
            transform: `scale(${scale})`,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Placeholder shown before load, while loading, or on embed failure */}
      {showPlaceholder && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-maroon-light via-ink-deep to-ink">
          <span className="eyebrow text-muted/40">Screenshot</span>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const { name, category, summary, stack, repo, demo, liveUrl, embedUrl } = project
  const hasLive = Boolean(liveUrl) && liveUrl !== 'TODO_ADD_LIVE_URL'

  const openLive = () => {
    if (hasLive) window.open(liveUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <Reveal as="article" delay={index * 0.1} className="h-full">
      <div
        className={`group h-full transition-transform duration-500 will-change-transform ${
          hasLive ? 'cursor-pointer hover:scale-[1.03]' : ''
        }`}
        role={hasLive ? 'link' : undefined}
        tabIndex={hasLive ? 0 : undefined}
        aria-label={hasLive ? `Visit ${name} live site` : undefined}
        onClick={openLive}
        onKeyDown={(e) => {
          if (hasLive && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            openLive()
          }
        }}
      >
        {/* Live preview plate — embeds the deployed site as a scaled-down mini preview */}
        <div className="relative aspect-[16/10] overflow-hidden border border-hairline bg-maroon transition-all duration-500 group-hover:border-oxblood group-hover:shadow-[0_24px_60px_-20px_rgba(200,32,44,0.5)]">
          <LivePreview url={embedUrl || liveUrl} name={name} />

          {/* Red veil sweeping up on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-oxblood/10 transition-transform duration-500 group-hover:scale-y-100"
          />

          {/* "Visit Live Site" label revealed on hover */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 border border-oxblood/60 bg-ink/80 px-3 py-1.5 text-[0.65rem] uppercase tracking-widest text-cream backdrop-blur">
              Visit Live Site
              <FiArrowUpRight size={13} aria-hidden="true" />
            </span>
          </div>

          {/* Repo / demo links, revealed on hover — stop propagation so they don't trigger the card's live-site click */}
          <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <a
              href={repo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${name} source code on GitHub`}
              onClick={(e) => e.stopPropagation()}
              className="flex h-9 w-9 items-center justify-center border border-hairline bg-ink/80 text-muted backdrop-blur transition-colors hover:border-oxblood hover:text-cream"
            >
              <FiGithub size={15} aria-hidden="true" />
            </a>
            <a
              href={demo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${name} live demo`}
              onClick={(e) => e.stopPropagation()}
              className="flex h-9 w-9 items-center justify-center border border-hairline bg-ink/80 text-muted backdrop-blur transition-colors hover:border-oxblood hover:text-cream"
            >
              <FiArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Caption row — 01 / name / category / arrow, like the reference */}
        <div className="mt-5 flex items-start gap-4">
          <span className="font-display text-2xl leading-none text-oxblood">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="flex-1">
            <h3 className="font-display text-xl uppercase tracking-wide text-cream transition-colors duration-300 group-hover:text-oxblood-text">
              {name}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted">{category}</p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-hairline px-2.5 py-1 text-[0.65rem] uppercase tracking-widest text-muted transition-colors duration-300 group-hover:border-oxblood/40"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm leading-relaxed text-muted">{summary}</p>
          </div>

          <FiArrowRight
            size={20}
            aria-hidden="true"
            className="mt-1 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-oxblood"
          />
        </div>
      </div>
    </Reveal>
  )
}

function FeaturedWork() {
  // Keep the deployed sites warm so the live previews aren't stuck on a cold start.
  useEffect(() => {
    // Prefer embedUrl where present (e.g. Streamlit's ?embed=true hits the app
    // directly; the plain URL just 303s to an auth gate and never warms it).
    // Also include each project's warmUrls (sleepy Render backends behind the site).
    const urls = PROJECTS.flatMap((p) => [
      p.embedUrl || p.liveUrl,
      ...(p.warmUrls || []),
    ]).filter((u) => u && u !== 'TODO_ADD_LIVE_URL')
    if (urls.length === 0) return undefined
    pingSites(urls)
    const id = setInterval(() => pingSites(urls), WAKE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="work" className="relative overflow-hidden border-t border-hairline py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header: title ── hairline ── link */}
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <h2 className="shrink-0 font-display text-2xl uppercase tracking-[0.1em] text-cream sm:text-3xl">
              Selected Projects
            </h2>

            <span aria-hidden="true" className="hidden h-px flex-1 bg-hairline sm:block" />

            <a
              href="https://github.com/RudraSuthar09"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex shrink-0 items-center gap-3 text-xs uppercase tracking-eyebrow text-muted transition-colors hover:text-cream"
            >
              View all projects
              <FiArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>

        {/* More projects live on GitHub */}
        <Reveal>
          <div className="mt-16 flex justify-center">
            <a
              href="https://github.com/RudraSuthar09"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-3 border border-hairline px-6 py-3 text-xs uppercase tracking-eyebrow text-muted transition-colors duration-300 hover:border-oxblood hover:text-cream"
            >
              More projects on GitHub
              <FiArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default FeaturedWork
