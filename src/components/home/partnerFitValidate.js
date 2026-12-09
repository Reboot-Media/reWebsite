/**
 * Validate PartnerFitForm fields with plain-English messages.
 * Kept pure and <= 10 cyclomatic complexity.
 */
export function validatePartnerFit(fields) {
  const name = String(fields.name ?? '').trim()
  const company = String(fields.company ?? '').trim()
  const email = String(fields.email ?? '').trim()
  const phone = String(fields.phone ?? '').trim()

  if (!name) return 'Enter your name.'
  if (!company) return 'Enter your roofing company name.'
  if (!email || !email.includes('@')) return 'Enter a valid email address.'
  if (phone.replace(/\D/g, '').length < 7) return 'Enter a valid phone number.'
  return null
}

/**
 * Build the POST /api/lead payload from PartnerFitForm state.
 * Uses Annual Revenue + Readiness pre-qualification fields.
 */
export function buildPartnerFitPayload(fields, attribution = {}) {
  const eventId = `pf_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  const annualRevenue = String(fields.annualRevenue ?? '').trim()
  const readiness = String(fields.readiness ?? '').trim()
  const qualified = !(annualRevenue === 'Under $500k' && readiness === 'Just exploring')

  return {
    event_id: eventId,
    event_name: 'Lead',
    qualified,
    source: 'partner_fit_form',
    name: String(fields.name ?? '').trim(),
    company: String(fields.company ?? '').trim(),
    annual_revenue: annualRevenue,
    readiness,
    email: String(fields.email ?? '').trim(),
    phone: String(fields.phone ?? '').trim(),
    attribution,
  }
}
