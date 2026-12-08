import React from 'react'
import { SITE_CONFIG } from '../config/site'
import { SiteFooter } from './ui/SiteShell'

export const BOOK_LINK = '/#inquiry'
export const COMPARE_LINK = '/roofing-marketing-companies'
export const VISIBILITY_LINK = '/visibility-check'
export const btnBase = 'inline-flex items-center justify-center rounded-[2px] bg-charcoal-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal-850'
export const wrap = 'mx-auto max-w-5xl px-6'
export const sec = 'py-14 md:py-20'
export const col = 'mx-auto max-w-3xl'
export const card = 'rounded-[2px] border border-hairline bg-alabaster p-6'
export const h2Class = 'font-serif text-2xl font-normal text-ink md:text-3xl'
export const bodyClass = 'text-base leading-relaxed text-ink-muted'
export const mutedClass = 'text-sm text-ink-subtle'

export function Logo({ className = 'h-7 w-7' }) {
  return (
    <img
      src={SITE_CONFIG.logoLight}
      alt={SITE_CONFIG.brandName}
      className={`${className} object-contain`}
    />
  )
}

export function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <span className={`inline-flex items-center justify-center font-mono text-xs ${className}`} aria-hidden="true">
      {name ? name.slice(0, 2).toUpperCase() : '•'}
    </span>
  )
}

export function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 text-xs ${className}`}>
      <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
        LinkedIn
      </a>
    </div>
  )
}

export function Footer() {
  return <SiteFooter />
}
