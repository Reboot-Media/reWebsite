import React, { useState } from 'react'
import { getAttribution } from '../../roofers/tracking'
import { Button, Eyebrow } from '../ui/Primitives'
import { buildPartnerFitPayload, validatePartnerFit } from './partnerFitValidate'

const INITIAL_FORM = {
  name: '',
  company: '',
  crewSize: 'Established Shop (5–15)',
  zip: '',
  email: '',
  phone: '',
}

/**
 * Inline institutional conversation form wired to POST /api/lead.
 */
export default function PartnerFitForm() {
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
    return (
      <div className="rounded-none border border-hairline bg-white p-8">
        <Eyebrow tone="light">Received</Eyebrow>
        <h3 className="mt-3 font-serif text-2xl text-ink">We&apos;ll be in touch shortly.</h3>
        <p className="mt-2 text-sm text-ink-muted">
          Thanks, {fields.name}. We&apos;ll review {fields.company} and reach out to set up a quick call.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-none border border-hairline bg-white p-7 md:p-9" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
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
            className="w-full rounded-none border border-hairline bg-white px-3 py-2.5 text-base text-ink"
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
            className="w-full rounded-none border border-hairline bg-white px-3 py-2.5 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="pf-size" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
            Company Size
          </label>
          <select
            id="pf-size"
            value={fields.crewSize}
            onChange={update('crewSize')}
            className="w-full rounded-none border border-hairline bg-white px-3 py-2.5 text-base text-ink"
          >
            <option>Growing Crew (2–5)</option>
            <option>Established Shop (5–15)</option>
            <option>Multi-Crew Operation (15+)</option>
          </select>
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
            className="w-full rounded-none border border-hairline bg-white px-3 py-2.5 text-base text-ink"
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
            className="w-full rounded-none border border-hairline bg-white px-3 py-2.5 text-base text-ink"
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
            className="w-full rounded-none border border-hairline bg-white px-3 py-2.5 text-base text-ink"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6">
        <Button type="submit" variant="dark" disabled={submitting}>
          {submitting ? 'Sending...' : 'Start a Conversation'}
        </Button>
      </div>
    </form>
  )
}
