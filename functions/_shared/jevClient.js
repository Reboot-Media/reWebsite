// Fail-open TypeSafe System One client for jev-1.14.0.
import { JEV_MODEL } from '../../src/roofers/intakeRouter.js'

export const JEV_URL = 'https://api.typesafe.ai/v1/systemone'
export { JEV_MODEL }

/**
 * Call TypeSafe System One with pinned jev-1.14.0 and fail-open timeout handling.
 */
export async function callJevSystemOne({
  apiKey,
  state,
  questions,
  timeoutMs = 3000,
  fetchImpl = fetch,
}) {
  const t0 = Date.now()
  if (!apiKey) return { ok: false, error: 'missing_api_key', latencyMs: 0 }
  try {
    const res = await fetchImpl(JEV_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: JEV_MODEL, state, questions }),
      signal: AbortSignal.timeout(timeoutMs),
    })
    const latencyMs = Date.now() - t0
    if (!res.ok) return { ok: false, error: `http_${res.status}`, latencyMs }
    const body = await res.json()
    if (!body?.answers || typeof body.answers !== 'object') {
      return { ok: false, error: 'malformed_response', latencyMs }
    }
    return { ok: true, answers: body.answers, latencyMs }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'fetch_failed'
    return { ok: false, error: msg.slice(0, 120), latencyMs: Date.now() - t0 }
  }
}
