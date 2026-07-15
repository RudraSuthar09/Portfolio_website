import { FiCode, FiCpu, FiTrendingUp, FiSearch, FiZap } from 'react-icons/fi'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const SERVICES = [
  {
    icon: FiCode,
    title: 'Full-Stack Development',
    description: 'React, Node.js, Express, MongoDB, REST APIs',
  },
  {
    icon: FiCpu,
    title: 'Agentic AI & GenAI Systems',
    description: 'LangChain, RAG pipelines, multi-agent workflows, prompt engineering',
  },
  {
    icon: FiTrendingUp,
    title: 'Data Analysis & Forecasting',
    description: 'Prophet, LightGBM, SHAP, predictive modeling',
  },
  {
    icon: FiSearch,
    title: 'Research & Behavioral Analytics',
    description: 'Experiment platforms, data pipelines, IIM Bangalore research',
  },
  {
    icon: FiZap,
    title: 'ML Systems & Automation',
    description: 'Anomaly detection, predictive maintenance, automated data extraction',
  },
]

function WhatIDo() {
  return (
    <section id="what-i-do" className="relative overflow-hidden border-t border-hairline py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="What I Do"
          title={
            <>
              Capabilities
              <span className="text-oxblood">.</span>
            </>
          }
          lede="Five disciplines I work across — from shipping production web systems to building the AI and data machinery behind them."
        />

        <ul className="mt-16 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3 lg:grid-cols-5">
          {SERVICES.map(({ icon: Icon, title, description }, i) => (
            <Reveal as="li" key={title} delay={i * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col bg-ink p-7 transition-colors duration-500 hover:bg-maroon">
                {/* Red rule that wipes across the top of the card on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-oxblood transition-transform duration-500 group-hover:scale-x-100"
                />

                <Icon
                  size={26}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="text-oxblood transition-transform duration-500 group-hover:-translate-y-1"
                />

                <h3 className="mt-8 font-display text-xl uppercase leading-tight tracking-wide text-cream">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>

                <span className="mt-auto pt-8 font-display text-sm text-hairline transition-colors duration-500 group-hover:text-oxblood">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default WhatIDo
