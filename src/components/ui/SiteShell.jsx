import React, { useState } from 'react'
import { SITE_CONFIG } from '../../config/site'
import { navigate } from '../../navigate'

const NAV_ITEMS = [
  { label: 'Platform', href: '/platform' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
]

/**
 * Palantir-style floating frosted-glass navbar on dark hero pages,
 * or crisp dark header on inner pages.
 */
export function SiteHeader({ floating = false }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate(href)
  }

  const wrapperClass = floating
    ? 'fixed top-4 left-4 right-4 z-50 mx-auto max-w-[1240px] rounded-md border border-white/15 bg-navy-950/75 backdrop-blur-md'
    : 'sticky top-0 z-50 border-b border-white/10 bg-navy-950'

  return (
    <header className={wrapperClass}>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3 md:px-7">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex items-center gap-3 text-left"
        >
          <img
            src={SITE_CONFIG.logoDark}
            alt={SITE_CONFIG.brandName}
            width={26}
            height={26}
            className="h-[26px] w-[26px] object-contain"
          />
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="text-[13px] text-gray-300 transition-colors duration-150 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#inquiry"
            onClick={(e) => handleNav(e, '/#inquiry')}
            className="rounded-none bg-white px-4 py-2 text-[13px] font-medium text-navy-950 transition-colors duration-150 hover:bg-gray-200"
          >
            Start a Conversation
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/20 text-white md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <span className="font-mono text-xs">{menuOpen ? '✕' : '≡'}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-navy-950 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="py-1 text-sm text-gray-200"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#inquiry"
              onClick={(e) => handleNav(e, '/#inquiry')}
              className="mt-2 inline-block bg-white px-4 py-2.5 text-center text-sm font-medium text-navy-950"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

/**
 * 4-column corporate footer shared across all Reboot Partners pages.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-14 text-[13px] text-gray-400">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <img
                src={SITE_CONFIG.logoDark}
                alt={SITE_CONFIG.brandName}
                width={22}
                height={22}
                className="h-[22px] w-[22px] object-contain"
              />
              <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="max-w-[34ch] leading-relaxed">
              Back office and growth partner for residential roofing companies. {SITE_CONFIG.city}.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
              Platform
            </h4>
            <ul className="space-y-2">
              <li><a href="/platform" onClick={(e) => { e.preventDefault(); navigate('/platform') }} className="hover:text-white">All-In-One Tools</a></li>
              <li><a href="/platform#see-it-live" onClick={(e) => { e.preventDefault(); navigate('/platform') }} className="hover:text-white">See Arc Live</a></li>
              <li><a href="/platform#margin" onClick={(e) => { e.preventDefault(); navigate('/platform') }} className="hover:text-white">Job Costing &amp; Margin</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
              Company
            </h4>
            <ul className="space-y-2">
              <li><a href="/how-it-works" onClick={(e) => { e.preventDefault(); navigate('/how-it-works') }} className="hover:text-white">A Roofer&apos;s Day</a></li>
              <li><a href="/about" onClick={(e) => { e.preventDefault(); navigate('/about') }} className="hover:text-white">About Us</a></li>
              <li><a href="/#inquiry" onClick={(e) => { e.preventDefault(); navigate('/#inquiry') }} className="hover:text-white">Start a Conversation</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
              Contact &amp; Legal
            </h4>
            <ul className="space-y-2">
              <li><a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">{SITE_CONFIG.email}</a></li>
              <li><a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></li>
              <li><a href="/privacy.html" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/terms.html" className="hover:text-white">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 pt-6 text-xs text-gray-500">
          <span>© 2026 {SITE_CONFIG.legalEntity} · DBA {SITE_CONFIG.brandName}</span>
          <span>{SITE_CONFIG.city} · United States</span>
        </div>
      </div>
    </footer>
  )
}
