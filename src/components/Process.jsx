import { FiSearch, FiZap, FiPenTool, FiCode, FiSend } from 'react-icons/fi'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const STEPS = [
  {
    num: '01',
    icon: FiSearch,
    title: 'Discover',
    description: 'Understanding the problem, data, and end users',
  },
  {
    num: '02',
    icon: FiZap,
    title: 'Research',
    description: 'Exploring approaches, models, and architecture options',
  },
  {
    num: '03',
    icon: FiPenTool,
    title: 'Build',
    description: 'Building full-stack systems and ML/AI pipelines',
  },
  {
    num: '04',
    icon: FiCode,
    title: 'Test',
    description: 'Validating with real data, refining accuracy and UX',
  },
  {
    num: '05',
    icon: FiSend,
    title: 'Deploy',
    description: 'Shipping, documenting, and iterating based on feedback',
  },
]

function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-hairline bg-ink-deep py-24 lg:py-32"
    >
      {/* Oversized word bleeding off the right edge */}
      <span
        aria-hidden="true"
        className="bleed-word absolute -right-[8%] top-1/2 z-0 -translate-y-1/2 text-[22vw] leading-none lg:text-[15vw]"
      >
        Process
      </span>

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="How I Work"
          title={
            <>
              My Process
              <span className="text-oxblood">.</span>
            </>
          }
        />

        <ol className="mt-16">
          {STEPS.map(({ num, icon: Icon, title, description }, i) => (
            <Reveal as="li" key={num} delay={i * 0.08}>
              <div className="group relative flex items-start gap-5 pb-10 sm:gap-8">
                {/* Connector line running through the badges */}
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[2.4rem] top-14 h-[calc(100%-2.5rem)] w-px bg-hairline sm:left-[4.65rem]"
                  />
                )}

                <span className="w-8 shrink-0 pt-3 font-display text-xl text-oxblood sm:w-12 sm:text-2xl">
                  {num}
                </span>

                {/* Circular icon badge */}
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-hairline bg-ink transition-colors duration-500 group-hover:border-oxblood group-hover:bg-maroon">
                  <Icon
                    size={20}
                    strokeWidth={1.25}
                    aria-hidden="true"
                    className="text-muted transition-colors duration-500 group-hover:text-oxblood-text"
                  />
                </span>

                <div className="pt-1.5">
                  <h3 className="eyebrow text-oxblood-text">{title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    {description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Process
