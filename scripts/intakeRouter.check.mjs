// Unit & boundary checks for src/roofers/intakeRouter.js, functions/_shared/jevClient.js,
// and functions/api/lead.js. Run: node scripts/intakeRouter.check.mjs
import assert from 'node:assert/strict'
import {
  CONFIDENCE_FLOOR,
  JEV_MODEL,
  MIN_SUBMISSION_MS,
  NICHE_FITS,
  ROUTE_COPY,
  ROUTES,
  buildIntakeJevQuestions,
  buildIntakeJevState,
  evaluateHardGates,
  evaluateRevenueGate,
  evaluateSpamGate,
  evaluateTerritoryGate,
  gateBoolHead,
  gateChoiceHead,
  normalizeZip,
  parseLockedZips,
  resolveIntakeDecision,
} from '../src/roofers/intakeRouter.js'
import { JEV_URL, callJevSystemOne } from '../functions/_shared/jevClient.js'
import { onRequestPost } from '../functions/api/lead.js'

// 1. Model pin & plain-language copy guard
assert.equal(JEV_MODEL, 'jev-1.14.0')
assert.notEqual(JEV_MODEL, 'jev-latest')
assert.equal(CONFIDENCE_FLOOR, 0.65)
assert.equal(MIN_SUBMISSION_MS, 1500)
assert.deepEqual(ROUTES, ['stage1_discovery', 'arc_standalone', 'nurture'])
assert.deepEqual(NICHE_FITS, ['residential_replacement', 'commercial', 'hybrid', 'non_roofer'])
assert.equal(/\b(mso|agency|agencies)\b/i.test(JSON.stringify(ROUTE_COPY)), false)
assert.ok(ROUTE_COPY.stage1_discovery.heading.length > 0)
assert.ok(ROUTE_COPY.stage1_discovery.summary.includes('$5,000 setup'))
assert.ok(ROUTE_COPY.stage1_discovery.summary.includes('24+ qualified inspections'))
assert.ok(ROUTE_COPY.arc_standalone.heading.length > 0)
assert.ok(ROUTE_COPY.arc_standalone.summary.includes('$2,000 setup + $1,000/mo'))
assert.equal(ROUTE_COPY.arc_standalone.bullets.length, 2)
assert.ok(ROUTE_COPY.arc_standalone.bullets.every((b) => b.length > 0))
assert.ok(ROUTE_COPY.nurture.heading.length > 0)
assert.equal(ROUTE_COPY.nurture.bullets.length, 2)
assert.ok(ROUTE_COPY.nurture.bullets.every((b) => b.length > 0))

// 2. ZIP normalization & locked-territory parsing
assert.equal(normalizeZip('75701'), '75701')
assert.equal(normalizeZip('75701-1234'), '75701')
assert.equal(normalizeZip('Tyler, TX 75701'), '75701')
assert.equal(normalizeZip('no zip here'), '')
assert.equal(normalizeZip(null), '')

const locked = parseLockedZips('75701, 75703; 75707\n75709-1111')
assert.equal(locked.size, 4)
assert.equal(locked.has('75701'), true)
assert.equal(locked.has('75709'), true)
assert.equal(locked.has('75001'), false)
assert.equal(parseLockedZips('').size, 0)

// 3. Spam / bot gate boundaries
const baseValid = {
  email: 'owner@apexroofing.com',
  phone: '9035551234',
  decisionMaker: 'Yes',
  annualRevenue: '$1M–$3M',
  zipCode: '75001',
  referral_code: '',
  submission_ms: 1500,
}
assert.deepEqual(evaluateSpamGate(baseValid), { isSpam: false, reasons: [] })
assert.deepEqual(evaluateSpamGate({ ...baseValid, submission_ms: 1499 }), { isSpam: true, reasons: ['too_fast'] })
assert.equal(evaluateSpamGate({ ...baseValid, submission_ms: 0 }).isSpam, true)
assert.equal(evaluateSpamGate({ ...baseValid, submission_ms: -1 }).isSpam, false)
assert.deepEqual(evaluateSpamGate({ ...baseValid, spam: true }), { isSpam: true, reasons: ['spam_flag'] })
assert.deepEqual(evaluateSpamGate({ ...baseValid, referral_code: 'bot-fill' }), { isSpam: true, reasons: ['honeypot'] })
assert.equal(evaluateSpamGate({ ...baseValid, referral_code: '   ' }).isSpam, false)
assert.deepEqual(evaluateSpamGate({ ...baseValid, email: '  ', phone: '  ' }), { isSpam: true, reasons: ['missing_contact'] })
assert.equal(evaluateSpamGate({ ...baseValid, email: '', phone: '9035551234' }).isSpam, false)

// 4. Revenue floor boundaries ($1M+)
for (const label of ['$1M–$3M', '$3M–$5M', '$5M+']) {
  assert.deepEqual(evaluateRevenueGate(label), { meetsFloor: true, band: '1m_plus' })
}
for (const label of ['Under $500K', '$500K–$1M']) {
  assert.deepEqual(evaluateRevenueGate(label), { meetsFloor: false, band: 'under_1m' })
}
assert.deepEqual(evaluateRevenueGate(1_000_000), { meetsFloor: true, band: '1m_plus' })
assert.deepEqual(evaluateRevenueGate(999_999), { meetsFloor: false, band: 'under_1m' })
assert.deepEqual(evaluateRevenueGate(''), { meetsFloor: false, band: 'unknown' })
assert.deepEqual(evaluateRevenueGate(null), { meetsFloor: false, band: 'unknown' })

// 5. Territory gate
assert.deepEqual(evaluateTerritoryGate({ zipCode: '75701' }, locked), { zip: '75701', locked: true })
assert.deepEqual(evaluateTerritoryGate({ city: 'Tyler, TX 75703' }, locked), { zip: '75703', locked: true })
assert.deepEqual(evaluateTerritoryGate({ zipCode: '75001' }, locked), { zip: '75001', locked: false })

// 6. Hard gates routing precedence
assert.equal(evaluateHardGates(baseValid, locked).deterministicRoute, 'stage1_discovery')
assert.equal(evaluateHardGates({ ...baseValid, decisionMaker: 'I share the decision' }, locked).deterministicRoute, 'stage1_discovery')
assert.equal(evaluateHardGates({ ...baseValid, decisionMaker: 'No' }, locked).deterministicRoute, 'nurture')
assert.equal(evaluateHardGates({ ...baseValid, referral_code: 'x' }, locked).deterministicRoute, 'nurture')
assert.equal(evaluateHardGates({ ...baseValid, annualRevenue: '$500K–$1M' }, locked).deterministicRoute, 'arc_standalone')
assert.equal(evaluateHardGates({ ...baseValid, zipCode: '75701' }, locked).deterministicRoute, 'arc_standalone')

// 7. Confidence floor & head gating (0.649 vs 0.65)
assert.equal(gateChoiceHead({ choice: 'residential_replacement', confidence: 0.65 }, NICHE_FITS, 'niche_fit').value, 'residential_replacement')
assert.equal(gateChoiceHead({ choice: 'residential_replacement', confidence: 0.649 }, NICHE_FITS, 'niche_fit').value, 'undecided')
assert.equal(gateChoiceHead({ choice: 'bad_value', confidence: 0.99 }, NICHE_FITS, 'niche_fit').reason, 'niche_fit:invalid')
assert.equal(gateChoiceHead(undefined, NICHE_FITS, 'niche_fit').reason, 'niche_fit:invalid')

assert.equal(gateBoolHead({ choice: true, confidence: 0.65 }, 'is_residential_replacement').value, true)
assert.equal(gateBoolHead({ choice: false, confidence: 0.649 }, 'is_residential_replacement').value, 'undecided')
assert.equal(gateBoolHead({ choice: 'true', confidence: 0.99 }, 'is_residential_replacement').reason, 'is_residential_replacement:invalid')

// 8. Jev questions & state builders
const q = buildIntakeJevQuestions()
assert.equal(q.niche_fit.type, 'choice')
assert.equal(q.intent_route.type, 'choice')
assert.equal(q.is_residential_replacement.type, 'bool')
assert.equal(q.has_immediate_buying_intent.type, 'bool')
const st = buildIntakeJevState({ ...baseValid, drivingFactor: 'x'.repeat(2000) }, evaluateHardGates(baseValid, locked))
assert.equal(st.driving_factor.length, 1200)
assert.equal(st.revenue_band, '1m_plus')

// 9. resolveIntakeDecision: shadow vs active, Jev cannot promote hard-gated leads
const commercialJev = {
  ok: true,
  latencyMs: 42,
  answers: {
    niche_fit: { choice: 'commercial', confidence: 0.9, probabilities: {} },
    intent_route: { choice: 'arc_standalone', confidence: 0.85, probabilities: {} },
    is_residential_replacement: { choice: false, confidence: 0.9, probabilities: {} },
    has_immediate_buying_intent: { choice: true, confidence: 0.8, probabilities: {} },
  },
}
const shadowRes = resolveIntakeDecision({ payload: baseValid, lockedZips: locked, jevResult: commercialJev, mode: 'shadow' })
assert.equal(shadowRes.mode, 'shadow')
assert.equal(shadowRes.deterministic_route, 'stage1_discovery')
assert.equal(shadowRes.shadow_route, 'arc_standalone')
assert.equal(shadowRes.final_route, 'stage1_discovery')

const activeRes = resolveIntakeDecision({ payload: baseValid, lockedZips: locked, jevResult: commercialJev, mode: 'active' })
assert.equal(activeRes.mode, 'active')
assert.equal(activeRes.final_route, 'arc_standalone')

const nonResBoolActive = resolveIntakeDecision({
  payload: baseValid,
  lockedZips: locked,
  jevResult: {
    ok: true,
    latencyMs: 10,
    answers: {
      niche_fit: { choice: 'hybrid', confidence: 0.9, probabilities: {} },
      intent_route: { choice: 'stage1_discovery', confidence: 0.9, probabilities: {} },
      is_residential_replacement: { choice: false, confidence: 0.9, probabilities: {} },
      has_immediate_buying_intent: { choice: true, confidence: 0.9, probabilities: {} },
    },
  },
  mode: 'active',
})
assert.equal(nonResBoolActive.final_route, 'arc_standalone')

const undecidedIntentActive = resolveIntakeDecision({
  payload: baseValid,
  lockedZips: locked,
  jevResult: {
    ok: true,
    latencyMs: 10,
    answers: {
      niche_fit: { choice: 'residential_replacement', confidence: 0.9, probabilities: {} },
      intent_route: { choice: 'stage1_discovery', confidence: 0.4, probabilities: {} },
      is_residential_replacement: { choice: true, confidence: 0.9, probabilities: {} },
      has_immediate_buying_intent: { choice: true, confidence: 0.9, probabilities: {} },
    },
  },
  mode: 'active',
})
assert.equal(undecidedIntentActive.final_route, 'stage1_discovery')

const promoteAttemptJev = {
  ok: true,
  latencyMs: 30,
  answers: {
    niche_fit: { choice: 'residential_replacement', confidence: 0.99, probabilities: {} },
    intent_route: { choice: 'stage1_discovery', confidence: 0.99, probabilities: {} },
    is_residential_replacement: { choice: true, confidence: 0.99, probabilities: {} },
    has_immediate_buying_intent: { choice: true, confidence: 0.99, probabilities: {} },
  },
}
const lockedActive = resolveIntakeDecision({
  payload: { ...baseValid, zipCode: '75701' },
  lockedZips: locked,
  jevResult: promoteAttemptJev,
  mode: 'active',
})
assert.equal(lockedActive.final_route, 'arc_standalone')

const nonRooferActive = resolveIntakeDecision({
  payload: baseValid,
  lockedZips: locked,
  jevResult: {
    ok: true,
    latencyMs: 25,
    answers: {
      niche_fit: { choice: 'non_roofer', confidence: 0.91, probabilities: {} },
      intent_route: { choice: 'stage1_discovery', confidence: 0.8, probabilities: {} },
      is_residential_replacement: { choice: false, confidence: 0.9, probabilities: {} },
      has_immediate_buying_intent: { choice: false, confidence: 0.8, probabilities: {} },
    },
  },
  mode: 'active',
})
assert.equal(nonRooferActive.final_route, 'nurture')
assert.deepEqual(nonRooferActive.fallback_reasons, [])
assert.equal(nonRooferActive.latency_ms, 25)
assert.equal(nonRooferActive.error, null)
assert.equal(nonRooferActive.heads.niche_fit, 'non_roofer')
assert.equal(nonRooferActive.confidences.niche_fit, 0.91)

const defaultModeErr = resolveIntakeDecision({
  payload: baseValid,
  lockedZips: locked,
  jevResult: { ok: false, error: 'timeout', latencyMs: 3001 },
})
assert.equal(defaultModeErr.mode, 'shadow')
assert.equal(defaultModeErr.final_route, 'stage1_discovery')
assert.equal(defaultModeErr.error, 'timeout')
assert.equal(defaultModeErr.latency_ms, 3001)
assert.ok(defaultModeErr.fallback_reasons.includes('jev_error:timeout'))
assert.ok(defaultModeErr.fallback_reasons.includes('niche_fit:invalid'))
assert.ok(defaultModeErr.fallback_reasons.includes('intent_route:invalid'))
assert.ok(defaultModeErr.fallback_reasons.includes('is_residential_replacement:invalid'))
assert.ok(defaultModeErr.fallback_reasons.includes('has_immediate_buying_intent:invalid'))

// 10. Fail-open callJevSystemOne
assert.deepEqual(await callJevSystemOne({ apiKey: undefined, state: {}, questions: {} }), {
  ok: false,
  error: 'missing_api_key',
  latencyMs: 0,
})
const httpErr = await callJevSystemOne({
  apiKey: 'test-key',
  state: {},
  questions: {},
  fetchImpl: async () => new Response('err', { status: 503 }),
})
assert.equal(httpErr.ok, false)
assert.equal(httpErr.error, 'http_503')

const badJson = await callJevSystemOne({
  apiKey: 'test-key',
  state: {},
  questions: {},
  fetchImpl: async () => new Response(JSON.stringify({ wrong: true }), { status: 200 }),
})
assert.equal(badJson.ok, false)
assert.equal(badJson.error, 'malformed_response')

const timeoutErr = await callJevSystemOne({
  apiKey: 'test-key',
  state: {},
  questions: {},
  fetchImpl: async () => {
    throw new Error('The operation was aborted due to timeout')
  },
})
assert.equal(timeoutErr.ok, false)
assert.ok(timeoutErr.error.includes('aborted'))

let capturedBody = null
const happyJev = await callJevSystemOne({
  apiKey: 'test-key',
  state: { a: 1 },
  questions: q,
  fetchImpl: async (url, init) => {
    assert.equal(url, JEV_URL)
    capturedBody = JSON.parse(init.body)
    return new Response(JSON.stringify({ answers: { niche_fit: { choice: 'residential_replacement', confidence: 0.9, probabilities: {} } } }), { status: 200 })
  },
})
assert.equal(happyJev.ok, true)
assert.equal(capturedBody.model, 'jev-1.14.0')

// 11. Cloudflare Pages Function onRequestPost
const badReqRes = await onRequestPost({
  request: new Request('https://rebootmedia.us/api/lead', { method: 'POST', body: 'not-json' }),
  env: {},
  waitUntil: () => {},
})
assert.equal(badReqRes.status, 400)

const missingIdRes = await onRequestPost({
  request: new Request('https://rebootmedia.us/api/lead', { method: 'POST', body: JSON.stringify({}) }),
  env: {},
  waitUntil: () => {},
})
assert.equal(missingIdRes.status, 400)

const validLeadRes = await onRequestPost({
  request: new Request('https://rebootmedia.us/api/lead', {
    method: 'POST',
    body: JSON.stringify({ ...baseValid, event_id: 'evt-1', zipCode: '75701' }),
  }),
  env: { LEGACY_HOLDCO_ZIPS: '75701' },
  waitUntil: (p) => p,
})
assert.equal(validLeadRes.status, 200)
const validLeadJson = await validLeadRes.json()
assert.equal(validLeadJson.route, 'arc_standalone')
assert.equal(validLeadJson.mode, 'shadow')

const scheduleRes = await onRequestPost({
  request: new Request('https://rebootmedia.us/api/lead', {
    method: 'POST',
    body: JSON.stringify({ event_id: 'evt-2', event_name: 'Schedule' }),
  }),
  env: {},
  waitUntil: (p) => p,
})
assert.equal(scheduleRes.status, 200)
assert.deepEqual(await scheduleRes.json(), { ok: true })

console.log('intakeRouter checks: ok')
