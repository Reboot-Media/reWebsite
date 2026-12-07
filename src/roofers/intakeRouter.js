// Pure /roofers 3-offer intake router & jev-1.14.0 guardrail module.
// No network/DB I/O, no Node/browser globals.

export const JEV_MODEL = 'jev-1.14.0'
export const CONFIDENCE_FLOOR = 0.65
export const MIN_SUBMISSION_MS = 1500

export const ROUTES = ['stage1_discovery', 'arc_standalone', 'nurture']
export const NICHE_FITS = ['residential_replacement', 'commercial', 'hybrid', 'non_roofer']
export const ONE_MILLION_PLUS_LABELS = ['$1M–$3M', '$3M–$5M', '$5M+']
export const SUB_ONE_MILLION_LABELS = ['Under $500K', '$500K–$1M']

export const ROUTE_COPY = {
  stage1_discovery: {
    heading: "You're in — pick a time that works.",
    summary:
      'Stage 1 Growth System: $5,000 setup + $3,000+/mo direct Google Ads spend, backed by our 24+ qualified inspections safety net.',
  },
  arc_standalone: {
    heading: 'Your best fit right now: the Arc CRM & Estimate System.',
    summary:
      'Built for growing roofing crews and markets where exclusive ad territory is already locked: $2,000 setup + $1,000/mo.',
    bullets: [
      'Instant roof measurements, fast proposals, and automated follow-up in one place.',
      'No long-term ad-spend commitment — upgrade into full Google Ads territory when you are ready.',
    ],
  },
  nurture: {
    heading: "Thanks — we'd want the decision-maker in the room for this one.",
    bullets: [
      'Loop in the owner, or whoever signs off on marketing spend.',
      "Come back together and we'll walk you both through it.",
    ],
  },
}

/**
 * Extract a normalized 5-digit US ZIP code from a string, or '' if none.
 */
export function normalizeZip(value) {
  const match = String(value ?? '').match(/\b(\d{5})(?:-\d{4})?\b/)
  return match ? match[1] : ''
}

/**
 * Parse a comma/whitespace-separated list of ZIP codes into a Set of 5-digit strings.
 */
export function parseLockedZips(csv) {
  const out = new Set()
  for (const part of String(csv ?? '').split(/[\s,;]+/)) {
    const zip = normalizeZip(part)
    if (zip) out.add(zip)
  }
  return out
}

const str = (v) => String(v === undefined || v === null ? '' : v)

function isTooFastSubmission(ms) {
  return typeof ms === 'number' && Number.isFinite(ms) && ms >= 0 && ms < MIN_SUBMISSION_MS
}

/**
 * Deterministic bot/spam gate.
 */
export function evaluateSpamGate(payload) {
  const p = payload || {}
  const reasons = []
  if (p.spam === true) reasons.push('spam_flag')
  if (str(p.referral_code).trim().length > 0) reasons.push('honeypot')
  if (!str(p.email).trim() && !str(p.phone).trim()) reasons.push('missing_contact')
  if (isTooFastSubmission(p.submission_ms)) reasons.push('too_fast')
  return { isSpam: reasons.length > 0, reasons }
}

/**
 * Deterministic $1M+ revenue floor gate.
 */
export function evaluateRevenueGate(annualRevenue) {
  const raw = String(annualRevenue ?? '').trim()
  if (ONE_MILLION_PLUS_LABELS.includes(raw)) return { meetsFloor: true, band: '1m_plus' }
  if (SUB_ONE_MILLION_LABELS.includes(raw)) return { meetsFloor: false, band: 'under_1m' }
  if (typeof annualRevenue === 'number' && Number.isFinite(annualRevenue)) {
    return annualRevenue >= 1_000_000
      ? { meetsFloor: true, band: '1m_plus' }
      : { meetsFloor: false, band: 'under_1m' }
  }
  return { meetsFloor: false, band: 'unknown' }
}

/**
 * Deterministic territory ZIP lock gate (never conflicts with Legacy HoldCo ZIPs).
 */
export function evaluateTerritoryGate(payload, lockedZips) {
  const zip = normalizeZip(payload?.zipCode || payload?.zip || payload?.postalCode || payload?.city)
  const locked = Boolean(zip && lockedZips instanceof Set && lockedZips.has(zip))
  return { zip, locked }
}

function pickDeterministicRoute(isDecisionMaker, isSpam, meetsFloor, territoryLocked) {
  if (!isDecisionMaker || isSpam) return 'nurture'
  if (!meetsFloor || territoryLocked) return 'arc_standalone'
  return 'stage1_discovery'
}

/**
 * Run all deterministic hard gates and return the code-owned route.
 */
export function evaluateHardGates(payload, lockedZips = new Set()) {
  const p = payload || {}
  const spam = evaluateSpamGate(p)
  const isDecisionMaker = p.decisionMaker !== 'No'
  const revenue = evaluateRevenueGate(p.annualRevenue)
  const territory = evaluateTerritoryGate(p, lockedZips)

  const reasons = [...spam.reasons]
  if (!isDecisionMaker) reasons.push('not_decision_maker')
  if (!revenue.meetsFloor) reasons.push(`revenue:${revenue.band}`)
  if (territory.locked) reasons.push(`territory_locked:${territory.zip}`)

  const deterministicRoute = pickDeterministicRoute(
    isDecisionMaker,
    spam.isSpam,
    revenue.meetsFloor,
    territory.locked,
  )

  return { spam, isDecisionMaker, revenue, territory, deterministicRoute, reasons }
}

/**
 * Build TypeSafe System One (jev-1.14.0) Choice + Bool questions for /roofers intake.
 */
export function buildIntakeJevQuestions() {
  return {
    niche_fit: {
      type: 'choice',
      instructions: 'Classify roofing business focus from intake answers.',
      criteria: {
        residential_replacement: 'Residential roof replacement/repair',
        commercial: 'Commercial/industrial roofing',
        hybrid: 'Both residential and commercial',
        non_roofer: 'Not a roofing contractor',
      },
    },
    intent_route: {
      type: 'choice',
      instructions: 'Recommend best offer route for this roofing lead.',
      criteria: {
        stage1_discovery: 'Ready for Stage 1 Discovery call ($1M+ open territory)',
        arc_standalone: 'Better fit for Arc CRM standalone ($2K setup + $1K/mo)',
        nurture: 'Needs decision-maker or not a fit right now',
      },
    },
    is_residential_replacement: {
      type: 'bool',
      instructions: 'True if the contractor primarily does residential roof replacement.',
    },
    has_immediate_buying_intent: {
      type: 'bool',
      instructions: 'True if timeline and driving factor show immediate buying intent.',
    },
  }
}

/**
 * Build compact Jev state payload from intake fields and deterministic gates.
 */
export function buildIntakeJevState(payload, gates) {
  const p = payload || {}
  return {
    company: str(p.company),
    city: str(p.city),
    zip: gates.territory.zip,
    annual_revenue: str(p.annualRevenue),
    ad_spend: str(p.adSpend),
    google_ads_status: str(p.googleAdsStatus),
    start_timeline: str(p.startTimeline),
    driving_factor: str(p.drivingFactor).slice(0, 1200),
    website_url: str(p.websiteUrl),
    revenue_band: gates.revenue.band,
    territory_locked: gates.territory.locked,
  }
}

/**
 * Gate a Choice head against allowed values and confidence floor.
 */
export function gateChoiceHead(answer, allowed, headName, floor = CONFIDENCE_FLOOR) {
  const confidence = answer?.confidence ?? null
  const probabilities = answer?.probabilities ?? null
  if (!answer || typeof confidence !== 'number' || !allowed.includes(answer.choice)) {
    return { value: 'undecided', confidence, probabilities, reason: `${headName}:invalid` }
  }
  if (confidence < floor) {
    return { value: 'undecided', confidence, probabilities, reason: `${headName}:low_confidence` }
  }
  return { value: answer.choice, confidence, probabilities, reason: null }
}

/**
 * Gate a Bool head against boolean choice and confidence floor.
 */
export function gateBoolHead(answer, headName, floor = CONFIDENCE_FLOOR) {
  const confidence = answer?.confidence ?? null
  const probabilities = answer?.probabilities ?? null
  if (!answer || typeof confidence !== 'number' || typeof answer.choice !== 'boolean') {
    return { value: 'undecided', confidence, probabilities, reason: `${headName}:invalid` }
  }
  if (confidence < floor) {
    return { value: 'undecided', confidence, probabilities, reason: `${headName}:low_confidence` }
  }
  return { value: answer.choice, confidence, probabilities, reason: null }
}

function pickJevRoute(gates, heads, jevOk) {
  if (gates.deterministicRoute !== 'stage1_discovery') return gates.deterministicRoute
  if (!jevOk) return gates.deterministicRoute
  if (heads.niche_fit.value === 'non_roofer') return 'nurture'
  if (heads.niche_fit.value === 'commercial' || heads.is_residential_replacement.value === false) {
    return 'arc_standalone'
  }
  if (heads.intent_route.value !== 'undecided') return heads.intent_route.value
  return gates.deterministicRoute
}

function buildHeadsSummary(heads, ok) {
  return {
    niche_fit: ok ? heads.niche_fit.value : null,
    intent_route: ok ? heads.intent_route.value : null,
    is_residential_replacement: ok ? heads.is_residential_replacement.value : null,
    has_immediate_buying_intent: ok ? heads.has_immediate_buying_intent.value : null,
  }
}

function buildConfidencesSummary(heads) {
  return {
    niche_fit: heads.niche_fit.confidence,
    intent_route: heads.intent_route.confidence,
    is_residential_replacement: heads.is_residential_replacement.confidence,
    has_immediate_buying_intent: heads.has_immediate_buying_intent.confidence,
  }
}

function collectFallbackReasons(gates, heads, ok, jevError) {
  const headReasons = Object.values(heads).map((h) => h.reason).filter(Boolean)
  const errReason = !ok && jevError ? [`jev_error:${jevError}`] : []
  return [...gates.reasons, ...headReasons, ...errReason]
}

/**
 * Combine deterministic hard gates with fail-open jev-1.14.0 heads.
 */
export function resolveIntakeDecision({ payload, lockedZips = new Set(), jevResult, mode = 'shadow' }) {
  const gates = evaluateHardGates(payload, lockedZips)
  const jev = jevResult || {}
  const ok = Boolean(jev.ok)
  const answers = ok ? jev.answers : {}

  const heads = {
    niche_fit: gateChoiceHead(answers.niche_fit, NICHE_FITS, 'niche_fit'),
    intent_route: gateChoiceHead(answers.intent_route, ROUTES, 'intent_route'),
    is_residential_replacement: gateBoolHead(answers.is_residential_replacement, 'is_residential_replacement'),
    has_immediate_buying_intent: gateBoolHead(answers.has_immediate_buying_intent, 'has_immediate_buying_intent'),
  }

  const shadowRoute = pickJevRoute(gates, heads, ok)
  const resolvedMode = mode === 'active' ? 'active' : 'shadow'
  const finalRoute = resolvedMode === 'active' ? shadowRoute : gates.deterministicRoute

  return {
    model_version: JEV_MODEL,
    mode: resolvedMode,
    deterministic_route: gates.deterministicRoute,
    shadow_route: shadowRoute,
    final_route: finalRoute,
    gates,
    heads: buildHeadsSummary(heads, ok),
    confidences: buildConfidencesSummary(heads),
    fallback_reasons: collectFallbackReasons(gates, heads, ok, jev.error),
    latency_ms: jev.latencyMs || 0,
    error: ok ? null : (jev.error || null),
  }
}
