import { FiFileText, FiArrowUpRight } from 'react-icons/fi'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const ROLES = [
  {
    role: 'Research Intern',
    org: 'IIM Bangalore',
    period: 'Jun 2025 – Present',
    points: [
      'Built a behavioral experiment platform serving 400+ participants',
      'Developed an AI participant assistant to guide subjects through study flows',
      'Automated a SEC filings + StockTwits data pipeline processing 10,000+ records',
    ],
  },
  {
    role: 'Software Development Intern',
    org: 'Kolsite Group of Industries',
    period: 'May 2025 – Present',
    points: [
      'Shipped a predictive maintenance system (3 ML models) across 1,000+ industrial battery reports',
      'Built a conversational AI assistant for natural-language report querying',
    ],
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-hairline py-24 lg:py-32"
    >
      <span
        aria-hidden="true"
        className="bleed-word absolute -left-[6%] top-1/2 z-0 -translate-y-1/2 text-[22vw] leading-none lg:text-[15vw]"
      >
        Work
      </span>

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Where I've Worked"
          title={
            <>
              Experience
              <span className="text-oxblood">.</span>
            </>
          }
        />

        {/* Timeline — red rail on the left, dark cards on the right */}
        <ol className="mt-16 border-l border-hairline pl-6 sm:pl-10">
          {ROLES.map(({ role, org, period, points }, i) => (
            <Reveal as="li" key={org} delay={i * 0.1}>
              <div className="group relative pb-12">
                {/* Node on the rail */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.65rem] top-2 h-2.5 w-2.5 rotate-45 border border-oxblood bg-ink transition-colors duration-500 group-hover:bg-oxblood sm:-left-[2.9rem]"
                />

                <div className="border border-hairline bg-ink-deep p-7 transition-colors duration-500 hover:border-oxblood/60 hover:bg-maroon/30">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-2xl uppercase tracking-wide text-cream sm:text-3xl">
                      {role}
                    </h3>
                    <p className="eyebrow shrink-0 text-oxblood-text">{period}</p>
                  </div>

                  <p className="mt-2 text-sm font-medium uppercase tracking-widest text-muted">
                    {org}
                  </p>

                  <hr className="rule my-5 max-w-[120px]" />

                  <ul className="space-y-2.5">
                    {points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-oxblood" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Research contribution */}
          <Reveal as="li" delay={0.2}>
            <div className="group relative">
              <span
                aria-hidden="true"
                className="absolute -left-[1.65rem] top-2 h-2.5 w-2.5 rotate-45 border border-oxblood bg-ink transition-colors duration-500 group-hover:bg-oxblood sm:-left-[2.9rem]"
              />

              <div className="border border-dashed border-hairline p-7 transition-colors duration-500 hover:border-oxblood/60">
                <p className="eyebrow text-oxblood-text">Research Contribution</p>

                <div className="mt-3 flex items-start gap-3">
                  <FiFileText
                    size={20}
                    strokeWidth={1.25}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-muted"
                  />
                  <div>
                    {/* TODO: replace with the real paper title and link */}
                    <a
                      href="#"
                      className="link-underline inline-flex items-center gap-1.5 font-display text-xl uppercase tracking-wide text-cream hover:text-oxblood-text"
                    >
                      Paper title coming soon
                      <FiArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <p className="mt-1.5 text-sm text-muted">
                      Research contribution, IIM Bangalore
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>
  )
}

export default Experience
