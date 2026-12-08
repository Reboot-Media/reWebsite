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
 */
export function buildPartnerFitPayload(fields, attribution = {}) {
  return {
    event_name: 'Lead',
    source: 'homepage_partner_fit',
    name: String(fields.name ?? '').trim(),
    company: String(fields.company ?? '').trim(),
    crew_size: String(fields.crewSize ?? '').trim(),
    zip: String(fields.zip ?? '').trim(),
    email: String(fields.email ?? '').trim(),
    phone: String(fields.phone ?? '').trim(),
    ...attribution,
  }
}
