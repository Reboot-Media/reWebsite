import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { navigate } from '../../navigate'
import { getAttribution } from '../../roofers/tracking'
import { Button, Eyebrow } from '../ui/Primitives'
import { buildPartnerFitPayload, validatePartnerFit } from './partnerFitValidate'

const CalendlyEmbed = lazy(() => import('../../roofers/CalendlyEmbed'))

const CREW_SIZE_OPTIONS = [
  'Growing Crew (2–5)',
  'Established Shop (5–15)',
  'Multi-Crew Operation (15+)',
]

const INITIAL_FORM = {
  name: '',
  company: '',
  crewSize: CREW_SIZE_OPTIONS[1],
  zip: '',
  email: '',
  phone: '',
}

function CompanySizeSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        id="pf-size"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-none border border-hairline bg-white px-3.5 py-3 text-left text-base text-ink transition-colors hover:border-ink"
      >
        <span>{value}</span>
        <span className="font-mono text-xs text-ink-subtle" aria-hidden="true">
          {open ? '▲' : '▼'}
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby="pf-size"
          className="absolute left-0 right-0 top-full z-30 mt-px border border-ink bg-white"
        >
          {CREW_SIZE_OPTIONS.map((opt) => {
            const selected = opt === value
            return (
              <li key={opt} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt)
                    setOpen(false)
                  }}
                  className={`block w-full px-3.5 py-2.5 text-left text-sm transition-colors ${
                    selected
                      ? 'bg-charcoal-950 font-medium text-white'
                      : 'text-ink hover:bg-alabaster'
                  }`}
                >
                  {opt}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/**
 * Inline & modal institutional conversation form wired to POST /api/lead -> Reboot CRM.
 */
export default function PartnerFitForm({ onSuccess }) {
  const [fields, setFields] = useState(INITIAL_FORM)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (key) => (e) => {
    setFields((prev) => ({ ...prev, [key]: e.target.value }))
    if (error) setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validatePartnerFit(fields)
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    try {
      const payload = buildPartnerFitPayload(fields, getAttribution())
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      setSubmitted(true)
    } catch {
      setError('Unable to send right now. Please email hello@rebootmedia.us.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    const handleScheduled = () => {
      if (onSuccess) onSuccess()
      navigate('/before-your-call')
    }
    return (
      <div className="rounded-none border border-hairline bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <Eyebrow tone="light">Step 2 · Pick a Time</Eyebrow>
            <h3 className="mt-2 font-serif text-2xl text-ink">
              Book your call, {fields.name}.
            </h3>
          </div>
          <a
            href="/before-your-call"
            onClick={(e) => {
              e.preventDefault()
              handleScheduled()
            }}
            className="text-xs font-medium text-ink-muted underline hover:text-ink"
          >
            Skip to pre-call walkthrough ›
          </a>
        </div>
        {typeof window !== 'undefined' && (
          <Suspense fallback={<div className="py-12 text-center text-sm text-ink-muted">Loading calendar...</div>}>
            <CalendlyEmbed
              name={fields.name}
              email={fields.email}
              phone={fields.phone}
              company={fields.company}
              onScheduled={handleScheduled}
            />
          </Suspense>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-none border border-hairline bg-white p-7 md:p-9" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pf-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Your Name
          </label>
          <input
            id="pf-name"
            type="text"
            value={fields.name}
            onChange={update('name')}
            placeholder="Seth Miller"
            className="w-full rounded-none border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="pf-company" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Roofing Company
          </label>
          <input
            id="pf-company"
            type="text"
            value={fields.company}
            onChange={update('company')}
            placeholder="Lone Star Roofing"
            className="w-full rounded-none border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="pf-size" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Company Size
          </label>
          <CompanySizeSelect
            value={fields.crewSize}
            onChange={(val) => setFields((prev) => ({ ...prev, crewSize: val }))}
          />
        </div>

        <div>
          <label htmlFor="pf-zip" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            City or ZIP Code
          </label>
          <input
            id="pf-zip"
            type="text"
            value={fields.zip}
            onChange={update('zip')}
            placeholder="75701"
            className="w-full rounded-none border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="pf-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Email
          </label>
          <input
            id="pf-email"
            type="email"
            value={fields.email}
            onChange={update('email')}
            placeholder="owner@company.com"
            className="w-full rounded-none border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="pf-phone" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Phone
          </label>
          <input
            id="pf-phone"
            type="tel"
            value={fields.phone}
            onChange={update('phone')}
            placeholder="(903) 555-0142"
            className="w-full rounded-none border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-7">
        <Button type="submit" variant="dark" disabled={submitting}>
          {submitting ? 'Sending...' : 'Start a Conversation'}
        </Button>
      </div>
    </form>
  )
}
