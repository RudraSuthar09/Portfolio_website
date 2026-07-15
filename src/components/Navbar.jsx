import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiX, FiChevronDown, FiLinkedin, FiGithub } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

const SOCIALS = [
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rudra-suthar-0b6381326/',
  },
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/RudraSuthar09' },
  { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/RudraSuthar/' },
]

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const RESUMES = [
  {
    label: 'AI & Data Analytics',
    href: 'https://drive.google.com/file/d/1wllUVgXEtHSm89cSkwxdgjhMOaWcg7iQ/view?usp=sharing',
  },
  {
    label: 'Software Engineer',
    href: 'https://drive.google.com/file/d/1oEMfGMlGyl9PSDVImfMPi38b94vizPQl/view?usp=sharing',
  },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const resumeRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the resume dropdown on outside click or Escape.
  useEffect(() => {
    if (!resumeOpen) return undefined
    const onPointer = (e) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target)) setResumeOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setResumeOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [resumeOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        scrolled
          ? 'border-b border-hairline bg-ink/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 lg:px-12"
      >
        <a href="#top" className="group flex items-baseline gap-2" aria-label="Rudra Suthar — back to top">
          <span className="font-display text-xl uppercase tracking-wide text-cream">Rudra</span>
          <span className="h-1.5 w-1.5 rounded-full bg-oxblood transition-transform duration-300 group-hover:scale-150" />
          <span className="font-display text-xl uppercase tracking-wide text-cream/50">Suthar</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-underline eyebrow text-muted hover:text-cream">
                {link.label}
              </a>
            </li>
          ))}

          {/* Social icons */}
          <li className="flex items-center gap-4 border-l border-hairline pl-6">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="text-muted transition-colors hover:text-oxblood-text"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </li>

          {/* Resume — dropdown with role-specific PDFs */}
          <li ref={resumeRef} className="relative">
            <button
              type="button"
              onClick={() => setResumeOpen((v) => !v)}
              aria-expanded={resumeOpen}
              aria-haspopup="true"
              className="eyebrow inline-flex items-center gap-1.5 border border-hairline px-3 py-1.5 text-cream transition-colors hover:border-oxblood hover:text-oxblood-text"
            >
              Resume
              <FiChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-300 ${resumeOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {resumeOpen && (
              <div className="absolute right-0 top-full mt-3 w-56 border border-hairline bg-ink/95 backdrop-blur-md">
                {RESUMES.map((r) => (
                  <a
                    key={r.label}
                    href={r.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() => setResumeOpen(false)}
                    className="block border-b border-hairline/60 px-4 py-3 text-sm text-muted transition-colors last:border-0 hover:bg-maroon/40 hover:text-cream"
                  >
                    {r.label}
                  </a>
                ))}
              </div>
            )}
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-cream md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-hairline bg-ink/95 backdrop-blur-md md:hidden"
      >
        <ul className="mx-auto max-w-7xl px-6 py-2">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-hairline/60">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="eyebrow block py-4 text-muted hover:text-cream"
              >
                {link.label}
              </a>
            </li>
          ))}

          {/* Resume links */}
          <li className="border-b border-hairline/60 last:border-0">
            <span className="eyebrow block pt-4 text-oxblood-text">Resume</span>
            {RESUMES.map((r) => (
              <a
                key={r.label}
                href={r.href}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setOpen(false)}
                className="block py-3 pl-4 text-sm text-muted hover:text-cream"
              >
                {r.label}
              </a>
            ))}
          </li>

          {/* Social icons */}
          <li className="flex items-center gap-6 py-4">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                onClick={() => setOpen(false)}
                className="text-muted transition-colors hover:text-oxblood-text"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
