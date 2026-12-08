import React, { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../../config/site'
import { navigate } from '../../navigate'
import PartnerFitForm from '../home/PartnerFitForm'

const NAV_ITEMS = [
  { label: 'Platform', href: '/platform' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
]

function ConversationModal({ open, onClose }) {
  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-conversation-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-[680px] overflow-y-auto rounded-[10px] border border-hairline bg-white p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-plum">
              Book a Consultation
            </div>
            <h2 id="modal-conversation-title" className="mt-1.5 font-serif text-2xl font-normal text-ink md:text-3xl">
              Let&apos;s see if we&apos;re a fit.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation modal"
            className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-hairline font-mono text-sm text-ink hover:border-ink"
          >
            ✕
          </button>
        </div>
        <PartnerFitForm onSuccess={onClose} />
      </div>
    </div>
  )
}

/**
 * Single-row transparent-to-solid header (Sidekick / NewSpring / Stellar pattern).
 * Top-bar "Start a Conversation" opens a popup modal on every page.
 */
export function SiteHeader({ floating = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!floating || typeof window === 'undefined') return undefined
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [floating])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    navigate(href)
  }

  const openModal = () => {
    setMenuOpen(false)
    setModalOpen(true)
  }

  const goToVsl = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      const el = document.getElementById('vsl')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    navigate('/#vsl')
  }

  const isLight = floating && scrolled
  const wrapperClass = floating
    ? `fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isLight ? 'border-b border-hairline bg-white text-ink' : 'bg-transparent text-white'
      }`
    : 'sticky top-0 z-50 border-b border-white/10 bg-charcoal-950 text-white'

  const logoSrc = isLight ? SITE_CONFIG.logoLight : SITE_CONFIG.logoDark
  const linkColor = isLight ? 'text-ink-muted hover:text-ink' : 'text-gray-200 hover:text-white'
  const ctaClass = isLight
    ? 'bg-charcoal-950 text-white hover:bg-charcoal-850'
    : 'bg-white text-charcoal-950 hover:bg-gray-200'

  return (
    <>
      <header className={wrapperClass}>
        <div className="border-b border-white/10 bg-charcoal-950 px-5 py-2 text-center text-xs text-gray-300 md:px-10">
          <span>Read CEO Kendall Reid&apos;s </span>
          <a
            href="/#vsl"
            onClick={goToVsl}
            className="font-medium text-white underline decoration-plum-light underline-offset-4 transition-colors hover:text-plum-light"
          >
            Letter to Shareholders
          </a>
        </div>
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 md:px-10">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="inline-flex items-center gap-3 text-left">
            <img
              src={logoSrc}
              alt={SITE_CONFIG.brandName}
              width={26}
              height={26}
              className="h-[26px] w-[26px] object-contain"
            />
            <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em]">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className={`text-[13px] transition-colors duration-150 ${linkColor}`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openModal}
              className={`rounded-[6px] px-4 py-2 text-[13px] font-medium transition-colors duration-150 ${ctaClass}`}
            >
              Book a Consultation
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-[6px] border md:hidden ${
              isLight ? 'border-hairline text-ink' : 'border-white/25 text-white'
            }`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <span className="font-mono text-xs">{menuOpen ? '✕' : '≡'}</span>
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-charcoal-950 px-5 py-4 text-white md:hidden">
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
              <button
                type="button"
                onClick={openModal}
                className="mt-2 inline-block rounded-[6px] bg-white px-4 py-2.5 text-center text-sm font-medium text-charcoal-950"
              >
                Book a Consultation
              </button>
            </div>
          </div>
        )}
      </header>
      <ConversationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

/**
 * Quiet single-column charcoal footer with coordinated Privacy & Terms links.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-950 py-14 text-[13px] text-gray-400">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 md:flex-row md:items-start">
          <div>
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

          <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-gray-300 sm:grid-cols-3">
            <li><a href="/platform" onClick={(e) => { e.preventDefault(); navigate('/platform') }} className="hover:text-white">Platform</a></li>
            <li><a href="/how-it-works" onClick={(e) => { e.preventDefault(); navigate('/how-it-works') }} className="hover:text-white">How It Works</a></li>
            <li><a href="/about" onClick={(e) => { e.preventDefault(); navigate('/about') }} className="hover:text-white">About</a></li>
            <li><a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">{SITE_CONFIG.email}</a></li>
            <li><a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></li>
            <li><a href="/privacy.html" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="/terms.html" className="hover:text-white">Terms of Use</a></li>
          </ul>
        </div>

        <div className="flex flex-wrap justify-between gap-4 pt-6 text-xs text-gray-500">
          <span>© 2026 {SITE_CONFIG.legalEntity} · DBA {SITE_CONFIG.brandName}</span>
          <span>{SITE_CONFIG.city} · United States</span>
        </div>
      </div>
    </footer>
  )
}
