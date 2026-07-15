import { motion } from 'framer-motion'
import { FiMail, FiPhone } from 'react-icons/fi'

const STATS = [
  { value: '2+', label: 'Years\nExperience' },
  { value: '4+', label: 'Major Projects\nShipped' },
  { value: 'Top 2.23%', label: 'Amazon ML\nSummer School' },
]

const EASE = [0.22, 1, 0.36, 1]

/* Plain object animations only. Framer writes an inline `transform`, so any
   element it animates must NOT also rely on a Tailwind translate class — the
   positioning lives on a plain wrapper, the motion lives on the child. */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
})

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-screen flex-col overflow-hidden pt-16">
      {/* ── Eyebrow bar ─────────────────────────────────────────────── */}
      <motion.div
        {...fadeUp(0)}
        className="relative z-30 mx-auto w-full max-w-[1600px] px-6 lg:px-12"
      >
        <div className="flex flex-col gap-2 border-b border-hairline py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow">
            <span className="text-oxblood-text">Software Developer</span>
            <span className="mx-3 text-hairline">/</span>
            <span className="text-muted">AI &amp; Full-Stack Engineer</span>
          </p>

          <p className="eyebrow flex items-center gap-2.5 text-muted">
            Available for Opportunities
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-oxblood animate-dot-pulse" />
          </p>
        </div>
      </motion.div>

      {/* ── Stage ───────────────────────────────────────────────────── */}
      <div className="relative flex-1">
        {/* Giant red word — full-bleed, centred, cropped at both edges.
            Wrapper owns the centring; motion only scales/fades the span. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1 z-0 -translate-x-1/2 select-none"
        >
          <motion.span
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: EASE }}
            className="block whitespace-nowrap bg-gradient-to-b from-[#e0202e] via-[#b81c27] to-[#1d0508] bg-clip-text font-display text-[23.5vw] uppercase leading-[0.82] tracking-tight text-transparent"
          >
            Portfolio
          </motion.span>
        </div>

        {/* Bottom fade — dissolves the word into the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-1/2 bg-gradient-to-t from-ink via-ink/80 to-transparent"
        />

        {/* Portrait — centre stage, in front of the word.
            Wrapper positions; motion child fades in. */}
        <div className="relative z-10 mx-auto mt-4 h-[42vh] sm:h-[46vh] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[80vh] lg:-translate-x-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
            className="relative h-full"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[40%] -z-10 aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-oxblood/20 blur-[110px]"
            />

            {/* TODO: portrait is /public/rudra_final.webp (transparent cut-out, PNG fallback).
                The bottom fade is baked into the file's alpha, so no CSS mask and no
                drop-shadow here — a shadow is what makes a cut-out read as a sticker. */}
            <picture>
              <source srcSet="/rudra_final.webp" type="image/webp" />
              <img
                src="/rudra_final.png"
                alt="Rudra Suthar"
                width="753"
                height="1280"
                className="mx-auto h-full w-auto object-contain object-bottom"
              />
            </picture>
          </motion.div>
        </div>

        {/* ── Copy + stats, sitting low over the word ─────────────────── */}
        <div className="relative z-20 lg:absolute lg:inset-x-0 lg:bottom-[3%]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-end gap-10 px-6 pb-14 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pb-0">
            {/* Left — name */}
            <div className="lg:col-span-5">
              <motion.p {...fadeUp(0.35)} className="font-script text-3xl text-cream sm:text-4xl">
                Hello, I&apos;m
              </motion.p>

              <motion.h1
                {...fadeUp(0.45)}
                className="mt-1 font-display text-[15vw] uppercase leading-[0.86] tracking-wide text-cream drop-shadow-[0_6px_30px_rgba(0,0,0,0.8)] sm:text-[10vw] lg:text-[5.5rem]"
              >
                Rudra
                <br />
                Suthar
              </motion.h1>

              <motion.p
                {...fadeUp(0.55)}
                className="mt-4 font-display text-base uppercase leading-snug tracking-[0.14em] text-oxblood-text sm:text-lg"
              >
                Full-Stack Developer
                <span className="mx-2 text-cream/40">|</span>
                <br className="hidden sm:block" />
                Agentic AI &amp; GenAI Systems
              </motion.p>

              <motion.div
                {...fadeUp(0.6)}
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
              >
                <a
                  href="mailto:rudrasuthar09@gmail.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                >
                  <FiMail size={15} className="text-oxblood" aria-hidden="true" />
                  rudrasuthar09@gmail.com
                </a>
                <a
                  href="tel:+919016009390"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                >
                  <FiPhone size={15} className="text-oxblood" aria-hidden="true" />
                  +91 90160 09390
                </a>
              </motion.div>

              <motion.p
                {...fadeUp(0.65)}
                className="mt-5 max-w-sm text-sm leading-relaxed text-muted"
              >
                I build full-stack products, agentic/GenAI systems, and data-driven platforms —
                from research prototypes to production dashboards.
              </motion.p>

              <motion.div {...fadeUp(0.75)} className="mt-7 flex flex-wrap items-center gap-6">
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-oxblood">
                    <span className="h-1.5 w-1.5 rounded-full bg-oxblood animate-dot-pulse" />
                  </span>
                  <span className="eyebrow text-muted">Available Worldwide</span>
                </span>

                <a href="#work" className="link-underline eyebrow text-cream hover:text-oxblood-text">
                  View Work →
                </a>
              </motion.div>
            </div>

            {/* Centre column left empty — the portrait occupies it */}
            <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

            {/* Right — stats rail */}
            <motion.dl
              {...fadeUp(0.85)}
              className="grid grid-cols-3 gap-4 lg:col-span-3 lg:w-full lg:max-w-[300px] lg:justify-self-end lg:grid-cols-1 lg:gap-0"
            >
              {STATS.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-t border-hairline pt-3 lg:flex-row lg:items-center lg:gap-5 lg:border-t-0 lg:border-b lg:py-4 lg:last:border-b-0"
                >
                  <dt className="font-display text-3xl leading-none tracking-wide text-oxblood lg:w-28 lg:text-4xl">
                    {value}
                  </dt>
                  <dd className="whitespace-pre-line text-[0.65rem] uppercase leading-relaxed tracking-eyebrow text-muted">
                    {label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
