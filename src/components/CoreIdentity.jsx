import Reveal from './ui/Reveal'

const CARDS = [
  {
    title: 'Agentic AI & GenAI',
    body: 'I build systems that reason — RAG pipelines, multi-agent workflows, and LLM tooling that holds up outside a demo.',
    accent: false,
    // Full class names — Tailwind scans source text, so these can never be
    // built by interpolation or they simply won't be generated.
    tilt: 'sm:-rotate-6',
    offset: 'sm:mt-0',
  },
  {
    title: 'Workflow Automation',
    body: 'I turn slow, manual institutional processes into clean, reliable digital workflows.',
    accent: true,
    tilt: 'sm:rotate-3',
    offset: 'sm:mt-16',
  },
  {
    title: 'Full-Stack Products',
    body: 'I design and ship end-to-end platforms — real APIs, real data, real users, not just a front end.',
    accent: false,
    tilt: 'sm:rotate-2',
    offset: 'sm:mt-6',
  },
]

function CoreIdentity() {
  return (
    <section
      id="identity"
      className="relative overflow-hidden border-t border-hairline py-24 lg:py-32"
    >
      {/* Ghost outline word behind everything */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[20vw] uppercase leading-none text-transparent [-webkit-text-stroke:1px_#241d1b]"
      >
        Engineer
      </span>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
          {/* ── Left: the story ─────────────────────────────────────── */}
          <div>
            <Reveal>
              <hr className="h-0.5 w-14 border-0 bg-oxblood" />
              <p className="eyebrow mt-5 text-oxblood-text">Core Identity</p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-5xl uppercase leading-[0.95] tracking-wide text-cream sm:text-6xl">
                Hi, I&apos;m Rudra
                <span className="text-oxblood">.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
                I&apos;m an Electronics &amp; Communication undergrad at NIT Surat who builds
                software for a living — full-stack products, agentic AI systems, and the data
                pipelines underneath them. I care about what actually ships, not what demos well.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
                I&apos;ve built a behavioral experiment platform for 400+ participants at IIM
                Bangalore, a predictive maintenance system across 1,000+ industrial reports, and
                forecasting tools that placed 3rd among 500+ at the PowerMind Hackathon. I like
                turning messy real-world problems into systems people actually use.
              </p>
            </Reveal>
          </div>

          {/* ── Right: scattered card cluster ───────────────────────── */}
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-4">
            {CARDS.map(({ title, body, accent, tilt, offset }, i) => (
              <Reveal as="li" key={title} delay={0.1 + i * 0.1} className={offset}>
                <article
                  className={`group h-full border p-6 transition-all duration-500 hover:rotate-0 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.8)] ${tilt} ${
                    accent
                      ? 'border-oxblood bg-oxblood'
                      : 'border-hairline bg-maroon hover:border-oxblood/60'
                  }`}
                >
                  {/* Dot chip */}
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      accent ? 'bg-ink/30' : 'bg-ink'
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${accent ? 'bg-ink' : 'bg-oxblood'}`}
                    />
                  </span>

                  <h3
                    className={`mt-7 font-display text-lg uppercase leading-tight tracking-wide ${
                      accent ? 'text-cream' : 'text-cream'
                    }`}
                  >
                    {title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      accent ? 'text-cream/85' : 'text-muted'
                    }`}
                  >
                    {body}
                  </p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default CoreIdentity
