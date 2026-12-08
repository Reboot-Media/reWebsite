import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { navigate } from '../../navigate'
import { getAttribution } from '../../roofers/tracking'
import { Button, Eyebrow } from '../ui/Primitives'
import { buildPartnerFitPayload, validatePartnerFit } from './partnerFitValidate'

const CalendlyEmbed = lazy(() => import('../../roofers/CalendlyEmbed'))

const REVENUE_OPTIONS = [
  'Under $500k',
  '$500k – $1M',
  '$1M – $3M',
  '$3M – $5M',
  '$5M+',
]

const READINESS_OPTIONS = [
  'Ready now (this month)',
  'Within 30–60 days',
  'Just exploring',
]

const INITIAL_FORM = {
  name: '',
  company: '',
  annualRevenue: REVENUE_OPTIONS[2],
  readiness: READINESS_OPTIONS[0],
  email: '',
  phone: '',
}

function CustomSelect({ id, options, value, onChange }) {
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
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-[6px] border border-hairline bg-white px-3.5 py-3 text-left text-base text-ink transition-colors hover:border-plum"
      >
        <span>{value}</span>
        <span className="font-mono text-xs text-ink-subtle" aria-hidden="true">
          {open ? '▲' : '▼'}
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-[6px] border border-plum/40 bg-white shadow-card"
        >
          {options.map((opt) => {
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
                      ? 'bg-plum font-medium text-white'
                      : 'text-ink hover:bg-plum-tint'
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
 * Inline & modal pre-qualification form wired to POST /api/lead -> Calendly -> /before-your-call.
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
      <div className="rounded-[10px] border border-hairline bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <Eyebrow tone="light">Step 2 · Pick a Time</Eyebrow>
            <h3 className="mt-2 font-serif text-2xl text-ink">
              Book your consultation, {fields.name}.
            </h3>
          </div>
          <a
            href="/before-your-call"
            onClick={(e) => {
              e.preventDefault()
              handleScheduled()
            }}
            className="text-xs font-medium text-ink-muted underline hover:text-plum"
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
    <form onSubmit={handleSubmit} className="rounded-[10px] border border-hairline bg-white p-7 md:p-9" noValidate>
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
            className="w-full rounded-[6px] border border-hairline bg-white px-3.5 py-3 text-base text-ink"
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
            className="w-full rounded-[6px] border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="pf-revenue" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Annual Revenue
          </label>
          <CustomSelect
            id="pf-revenue"
            options={REVENUE_OPTIONS}
            value={fields.annualRevenue}
            onChange={(val) => setFields((prev) => ({ ...prev, annualRevenue: val }))}
          />
        </div>

        <div>
          <label htmlFor="pf-readiness" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            When Are You Looking to Start?
          </label>
          <CustomSelect
            id="pf-readiness"
            options={READINESS_OPTIONS}
            value={fields.readiness}
            onChange={(val) => setFields((prev) => ({ ...prev, readiness: val }))}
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
            className="w-full rounded-[6px] border border-hairline bg-white px-3.5 py-3 text-base text-ink"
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
            className="w-full rounded-[6px] border border-hairline bg-white px-3.5 py-3 text-base text-ink"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-7">
        <Button type="submit" variant="plum" disabled={submitting}>
          {submitting ? 'Sending...' : 'Book a Consultation'}
        </Button>
      </div>
    </form>
  )
}
