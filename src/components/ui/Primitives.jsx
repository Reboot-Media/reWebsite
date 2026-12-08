import React from 'react'

/**
 * Architectural eyebrow with a 1px brass hairline and uppercase mono label.
 */
export function Eyebrow({ children, tone = 'light', className = '' }) {
  const color = tone === 'dark' ? 'text-gray-400' : 'text-ink-subtle'
  return (
    <div className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${color} ${className}`}>
      <span className="inline-block h-px w-[18px] bg-brass" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

/**
 * Monochrome-first institutional button or link.
 */
export function Button({ as = 'button', variant = 'white', className = '', children, ...props }) {
  const Tag = as
  const base =
    'inline-flex items-center justify-center gap-2 rounded font-sans text-sm font-medium transition-colors duration-150 active:scale-[0.96] disabled:opacity-50'
  const variants = {
    white: 'bg-white text-navy-950 hover:bg-gray-200 px-5 py-3',
    dark: 'bg-navy-950 text-white hover:bg-navy-800 px-5 py-3',
    'quiet-dark': 'text-gray-100 border-b border-white/20 pb-0.5 hover:border-white rounded-none px-0 py-0',
  }
  return (
    <Tag className={`${base} ${variants[variant] || variants.white} ${className}`} {...props}>
      {children}
    </Tag>
  )
}

/**
 * Page section wrapper enforcing consistent surface polarity and spacing.
 */
export function Section({ id, surface = 'white', className = '', children }) {
  const surfaces = {
    white: 'bg-white text-ink border-b border-hairline',
    alabaster: 'bg-alabaster text-ink border-b border-hairline',
    navy: 'bg-navy-950 text-gray-50',
  }
  return (
    <section id={id} className={`py-20 md:py-24 ${surfaces[surface] || surfaces.white} ${className}`}>
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">{children}</div>
    </section>
  )
}
