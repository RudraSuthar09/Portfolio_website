import {
  FiCheck,
  FiCode,
  FiLayers,
  FiCpu,
  FiDatabase,
  FiTool,
  FiBookOpen,
  FiLinkedin,
  FiGithub,
  FiMail,
  FiPhone,
} from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const TRAITS = ['Detail-oriented', 'Research-driven', 'Full-stack + AI focus', 'Always learning']

const SOCIALS = [
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rudra-suthar-0b6381326/',
  },
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/RudraSuthar09' },
  { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/RudraSuthar/' },
]

const CONTACTS = [
  { icon: FiMail, label: 'rudrasuthar09@gmail.com', href: 'mailto:rudrasuthar09@gmail.com' },
  { icon: FiPhone, label: '+91 90160 09390', href: 'tel:+919016009390' },
]

const EDUCATION = [
  {
    title: 'B.Tech, Electronics & Communication',
    org: 'NIT Surat — CGPA 8.48 / 10',
    period: '2023 – 2027',
  },
  {
    title: 'Training & Placement Coordinator',
    org: 'NIT Surat — coordinated placement activities for 200+ students',
    period: 'Current',
  },
]

const SKILL_GROUPS = [
  {
    icon: FiCode,
    title: 'Languages',
    skills: ['Python', 'C++', 'JavaScript'],
  },
  {
    icon: FiCpu,
    title: 'ML & Data Science',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'LangChain',
      'RAG Pipelines',
      'Prompt Engineering',
    ],
  },
  {
    icon: FiLayers,
    title: 'Frontend & Backend',
    skills: ['React.js', 'Node.js', 'Express.js', 'FastAPI', 'Django', 'REST APIs', 'oTree'],
  },
  {
    icon: FiDatabase,
    title: 'Databases',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    icon: FiTool,
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Google Colab', 'Jupyter Notebook'],
  },
  {
    icon: FiBookOpen,
    title: 'Coursework',
    skills: ['OOP', 'DBMS', 'Computer Networks', 'DSA', 'IoT'],
  },
]

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-hairline bg-ink-deep py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="About Me"
          title={
            <>
              Education &amp; Skills
              <span className="text-oxblood">.</span>
            </>
          }
        />

        {/* ── Education + traits ───────────────────────────────────────── */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="eyebrow text-oxblood-text">Education</h3>
            </Reveal>

            <ul className="mt-6">
              {EDUCATION.map(({ title, org, period }, i) => (
                <Reveal as="li" key={title} delay={i * 0.08}>
                  <div className="group flex flex-col gap-1 border-b border-hairline py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <div>
                      <p className="font-display text-xl uppercase tracking-wide text-cream transition-colors duration-300 group-hover:text-oxblood-text">
                        {title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{org}</p>
                    </div>
                    <span className="eyebrow shrink-0 text-oxblood-text">{period}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <h3 className="eyebrow text-oxblood-text">How I Work</h3>

              <ul className="mt-6 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2">
                {TRAITS.map((trait) => (
                  <li
                    key={trait}
                    className="flex items-center gap-3 bg-ink-deep px-5 py-4 text-sm text-cream"
                  >
                    <FiCheck size={15} className="shrink-0 text-oxblood" aria-hidden="true" />
                    {trait}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* ── Skills, grouped ──────────────────────────────────────────── */}
        <Reveal>
          <h3 className="eyebrow mt-20 text-oxblood-text">Skills</h3>
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map(({ icon: Icon, title, skills }, i) => (
            <Reveal as="li" key={title} delay={i * 0.08} className="h-full">
              <article className="group h-full border border-hairline bg-ink p-6 transition-all duration-500 hover:border-oxblood/60 hover:bg-maroon/40">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-maroon transition-colors duration-500 group-hover:border-oxblood">
                    <Icon size={17} strokeWidth={1.5} className="text-oxblood" aria-hidden="true" />
                  </span>

                  <h4 className="flex-1 font-display text-lg uppercase tracking-wide text-cream">
                    {title}
                  </h4>

                  <span className="font-display text-sm tracking-widest text-hairline transition-colors duration-500 group-hover:text-oxblood">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-hairline px-3 py-1.5 text-xs text-muted transition-colors duration-300 hover:border-oxblood hover:text-cream"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* ── Connect: socials + direct contact ────────────────────────── */}
        <Reveal>
          <h3 className="eyebrow mt-20 text-oxblood-text">Let&rsquo;s Connect</h3>
        </Reveal>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <Reveal as="ul" className="flex flex-wrap gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-3 border border-hairline bg-ink px-5 py-3 text-sm text-cream transition-all duration-300 hover:border-oxblood hover:bg-maroon/40"
                >
                  <Icon size={17} className="text-oxblood" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </Reveal>

          <Reveal as="ul" delay={0.1} className="flex flex-col gap-3 lg:items-end">
            {CONTACTS.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-3 text-sm text-muted transition-colors duration-300 hover:text-cream"
                >
                  <Icon
                    size={16}
                    className="text-oxblood transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  {label}
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
