import Reveal from './Reveal'

/**
 * The masthead used at the top of every section: red eyebrow, condensed display
 * title, optional lede, and the thin red hairline divider.
 */
function SectionHeader({ eyebrow, title, lede, align = 'left' }) {
  const centered = align === 'center'

  return (
    <header className={centered ? 'text-center' : ''}>
      <Reveal>
        <p className="eyebrow text-oxblood-text">{eyebrow}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-wide text-cream sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>

      <Reveal delay={0.14}>
        <hr className={`rule mt-6 ${centered ? 'mx-auto max-w-xs' : 'max-w-[220px]'}`} />
      </Reveal>

      {lede && (
        <Reveal delay={0.18}>
          <p
            className={`mt-6 max-w-2xl text-base leading-relaxed text-muted ${
              centered ? 'mx-auto' : ''
            }`}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </header>
  )
}

export default SectionHeader
