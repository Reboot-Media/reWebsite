import React, { Suspense, lazy, useState } from 'react'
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
  annualRevenue: '',
  readiness: '',
  email: '',
  phone: '',
}

function OptionList({ options, selected, onSelect }) {
  return (
    <div className="mt-5 space-y-2.5">
      {options.map((opt) => {
        const active = selected === opt
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onSelect(opt)}
            className={`flex w-full items-center justify-between rounded-[6px] border px-4 py-3.5 text-left text-[15px] font-medium transition-colors ${
              active
                ? 'border-plum bg-plum-tint text-ink'
                : 'border-hairline bg-white text-ink hover:border-plum hover:bg-plum-tint/50'
            }`}
          >
            <span>{opt}</span>
            <span className="font-mono text-xs text-plum" aria-hidden="true">›</span>
          </button>
        )
      })}
    </div>
  )
}

function ContactFields({ fields, update, error, submitting, onBack }) {
  return (
    <div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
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

      <div className="mt-6 flex items-center justify-between gap-4">
        <button type="button" onClick={onBack} className="text-xs font-medium text-ink-muted hover:text-ink">
          ← Back
        </button>
        <Button type="submit" variant="plum" disabled={submitting}>
          {submitting ? 'Sending...' : 'Book a Consultation'}
        </Button>
      </div>
    </div>
  )
}

/**
 * Screen-by-screen 4-step hairline progression pre-qualification flow:
 * 1) Annual Revenue -> 2) Readiness -> 3) Contact Details -> 4) Calendly -> /before-your-call.
 */
export default function PartnerFitForm({ onSuccess }) {
  const [step, setStep] = useState(0)
  const [fields, setFields] = useState(INITIAL_FORM)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const progressPct = ((step + 1) / 4) * 100

  const update = (key) => (e) => {
    setFields((prev) => ({ ...prev, [key]: e.target.value }))
    if (error) setError(null)
  }

  const pickRevenue = (val) => {
    setFields((prev) => ({ ...prev, annualRevenue: val }))
    setStep(1)
  }

  const pickReadiness = (val) => {
    setFields((prev) => ({ ...prev, readiness: val }))
    setStep(2)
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
      setStep(3)
    } catch {
      setError('Unable to send right now. Please email hello@rebootmedia.us.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleScheduled = () => {
    if (onSuccess) onSuccess()
    navigate('/before-your-call')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-[10px] border border-hairline bg-white shadow-[0_14px_40px_-12px_rgba(20,20,19,0.14)]"
      noValidate
    >
      {/* Thin 2px plum hairline progress bar */}
      <div className="h-[2px] w-full bg-hairline">
        <div
          className="h-full bg-plum transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="p-7 md:p-9">
        {step === 0 && (
          <div>
            <Eyebrow tone="light">Revenue</Eyebrow>
            <h3 className="mt-2.5 font-serif text-2xl font-normal text-ink">
              What is your company&apos;s annual revenue?
            </h3>
            <OptionList options={REVENUE_OPTIONS} selected={fields.annualRevenue} onSelect={pickRevenue} />
          </div>
        )}

        {step === 1 && (
          <div>
            <Eyebrow tone="light">Timeline</Eyebrow>
            <h3 className="mt-2.5 font-serif text-2xl font-normal text-ink">
              When are you looking to get started?
            </h3>
            <OptionList options={READINESS_OPTIONS} selected={fields.readiness} onSelect={pickReadiness} />
            <button
              type="button"
              onClick={() => setStep(0)}
              className="mt-5 text-xs font-medium text-ink-muted hover:text-ink"
            >
              ← Back
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <Eyebrow tone="light">Details</Eyebrow>
            <h3 className="mt-2.5 font-serif text-2xl font-normal text-ink">
              Where should we send your consultation details?
            </h3>
            <ContactFields
              fields={fields}
              update={update}
              error={error}
              submitting={submitting}
              onBack={() => setStep(1)}
            />
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <Eyebrow tone="light">Calendar</Eyebrow>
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
        )}
      </div>
    </form>
  )
}
