// Cloudflare Pages Function — POST /api/lead
//
// Same-origin endpoint the pre-qual form AND the Calendly booking
// step post to instead of hitting a client-visible webhook URL directly.
// On each submit it:
//
//   1. Fires the Meta Conversions API (CAPI) "Lead" or "Schedule" event
//      server-side — for qualified leads and for every booking — using the
//      SAME event_id the browser pixel used, so Meta dedupes the browser +
//      server events into one. payload.event_name (validated against an
//      allowlist, defaulting to 'Lead') picks which standard event fires.
//   2. Forwards Lead payloads (Qualified and Nurture alike) to the
//      GoHighLevel inbound webhook (GHL_WEBHOOK_URL, legacy
//      ZAPIER_WEBHOOK_URL fallback) server-side, so the webhook URL never ships in the public
//      JS bundle. Schedule payloads are NOT forwarded — bookings reach the
//      CRM through the Calendly → GHL webhook subscription (Workflow #2),
//      and forwarding them here re-runs Workflow #1's Create contact with
//      a payload that lacks the qualifier keys, wiping those fields on
//      the contact.
//
//   3. Copies every payload (Lead AND Schedule) to the Reboot CRM
//      (crm-form edge function on Supabase) when CRM_FORM_SECRET is set, so
//      form fills and site bookings land in crm.rebootmedia.us. GHL keeps
//      getting its copy until the GHL cutover; this runs alongside it.
//
// All secrets (META_CAPI_TOKEN, META_DATASET_ID, META_TEST_EVENT_CODE, CRM_FORM_SECRET,
// GHL_WEBHOOK_URL, legacy ZAPIER_WEBHOOK_URL) are read from context.env — set them in the
// Cloudflare Pages dashboard (Settings → Environment variables), never
// commit them. The dataset ID default below ('943826127904095') is the
// public Meta pixel ID, not a secret — Meta dataset IDs equal pixel IDs.

import { callJevSystemOne } from '../_shared/jevClient.js'
import {
  buildIntakeJevQuestions,
  buildIntakeJevState,
  evaluateHardGates,
  parseLockedZips,
  resolveIntakeDecision,
} from '../../src/roofers/intakeRouter.js'

const DEFAULT_DATASET_ID = '943826127904095'
const CAPI_VERSION = 'v21.0'

// Meta standard events this endpoint is allowed to fire server-side.
// Anything else supplied by the client falls back to 'Lead' — client
// input must never be passed straight into the CAPI event name.
const ALLOWED_EVENT_NAMES = ['Lead', 'Schedule']
const CONTENT_NAME_BY_EVENT = {
  Lead: 'roofer_prequal',
  Schedule: 'roofer_booking',
}

/**
 * Validate payload.event_name against the allowlist, defaulting to 'Lead'.
 */
function resolveEventName(payload) {
  return ALLOWED_EVENT_NAMES.includes(payload.event_name) ? payload.event_name : 'Lead'
}

/**
 * Trim + lowercase an email address per Meta's CAPI hashing spec.
 */
export function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase()
}

/**
 * Strip a phone number down to digits only and, for a bare 10-digit US
 * number, prepend the '1' country code (E.164 without the leading '+',
 * per Meta's CAPI spec).
 */
export function normalizePhone(phone) {
  const digits = String(phone ?? '').replace(/\D/g, '')
  if (digits.length === 10) return `1${digits}`
  return digits
}

/**
 * SHA-256 hash a string and return lowercase hex, using WebCrypto
 * (available in the Cloudflare Workers/Pages Functions runtime).
 */
export async function sha256hex(input) {
  const bytes = new TextEncoder().encode(String(input ?? ''))
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * Build and send the Meta Conversions API "Lead" or "Schedule" event
 * (per payload.event_name, validated against the allowlist). Never
 * throws — logs and resolves on failure so it can safely run inside
 * Promise.allSettled without surfacing an unhandled path.
 */
async function sendCapiEvent(payload, context) {
  const { env, request } = context
  const token = env.META_CAPI_TOKEN
  if (!token) {
    console.error('[lead] META_CAPI_TOKEN unset — skipping CAPI event')
    return
  }

  const datasetId = env.META_DATASET_ID || DEFAULT_DATASET_ID
  const attribution = payload.attribution || {}
  const eventName = resolveEventName(payload)

  const userData = {
    em: [await sha256hex(normalizeEmail(payload.email))],
    ph: [await sha256hex(normalizePhone(payload.phone))],
    client_ip_address: request.headers.get('CF-Connecting-IP'),
    client_user_agent: request.headers.get('User-Agent'),
  }
  if (attribution.fbp) userData.fbp = attribution.fbp
  if (attribution.fbc) userData.fbc = attribution.fbc

  const body = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: payload.event_id,
        action_source: 'website',
        event_source_url: `https://rebootmedia.us${attribution.landing_page || '/'}`,
        user_data: userData,
        custom_data: { content_name: CONTENT_NAME_BY_EVENT[eventName] },
      },
    ],
    access_token: token,
    ...(env.META_TEST_EVENT_CODE ? { test_event_code: env.META_TEST_EVENT_CODE } : {}),
  }

  try {
    const res = await fetch(`https://graph.facebook.com/${CAPI_VERSION}/${datasetId}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const responseText = await res.text().catch(() => '<unreadable response body>')
      console.error('[lead] CAPI event rejected', res.status, responseText)
    }
  } catch (err) {
    console.error('[lead] CAPI request failed', err)
  }
}

/**
 * Forward Lead payloads to the GoHighLevel inbound webhook, unchanged except
 * for a normalized event_name and a flat tags_csv string (GHL maps it without
 * parsing an array). Schedule payloads are deliberately NOT
 * forwarded: bookings reach the CRM via the Calendly → GHL webhook
 * subscription (Workflow #2), and a Schedule payload re-running
 * Workflow #1's Create contact wipes the qualifier fields it lacks.
 * Skips silently if neither GHL_WEBHOOK_URL nor the legacy
 * ZAPIER_WEBHOOK_URL is configured. Never throws.
 */
async function forwardToCrm(payload, context) {
  const webhookUrl = context.env.GHL_WEBHOOK_URL || context.env.ZAPIER_WEBHOOK_URL
  if (!webhookUrl) return

  const eventName = resolveEventName(payload)
  if (eventName !== 'Lead') return

  const forwardPayload = { ...payload, event_name: eventName }
  if (Array.isArray(payload.tags)) forwardPayload.tags_csv = payload.tags.join(', ')

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(forwardPayload),
    })

    if (!res.ok) {
      const responseText = await res.text().catch(() => '<unreadable response body>')
      console.error('[lead] CRM forward rejected', res.status, responseText)
    }
  } catch (err) {
    console.error('[lead] CRM forward failed', err)
  }
}

const DEFAULT_CRM_FORM_URL = 'https://fqlgfmuiedrdowxnvcjv.supabase.co/functions/v1/crm-form'

/**
 * Copy the payload to the Reboot CRM. Lead and Schedule both go: a Schedule
 * marks the roofer booked there. Skips silently without CRM_FORM_SECRET.
 * Never throws.
 */
async function forwardToRebootCrm(payload, context) {
  const secret = context.env.CRM_FORM_SECRET
  if (!secret) return
  try {
    const res = await fetch(context.env.CRM_FORM_URL || DEFAULT_CRM_FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-form-secret': secret },
      body: JSON.stringify({ ...payload, event_name: resolveEventName(payload) }),
    })
    if (!res.ok) {
      const responseText = await res.text().catch(() => '<unreadable response body>')
      console.error('[lead] Reboot CRM forward rejected', res.status, responseText)
    }
  } catch (err) {
    console.error('[lead] Reboot CRM forward failed', err)
  }
}

export async function runIntakeRouting(payload, env = {}, fetchImpl) {
  const lockedZips = parseLockedZips(env.LEGACY_HOLDCO_ZIPS || env.LOCKED_TERRITORY_ZIPS || '')
  const gates = evaluateHardGates(payload, lockedZips)
  const shadowEnabled = env.JEV_SHADOW_ENABLED !== 'false'
  const jevResult =
    shadowEnabled && env.TYPESAFE_API_KEY
      ? await callJevSystemOne({
          apiKey: env.TYPESAFE_API_KEY,
          state: buildIntakeJevState(payload, gates),
          questions: buildIntakeJevQuestions(),
          fetchImpl,
        })
      : { ok: false, error: env.TYPESAFE_API_KEY ? 'shadow_disabled' : 'missing_api_key', latencyMs: 0 }

  const decision = resolveIntakeDecision({
    payload,
    lockedZips,
    jevResult,
    mode: env.JEV_INTAKE_MODE === 'active' ? 'active' : 'shadow',
  })

  console.log(
    '[lead:jev_shadow]',
    JSON.stringify({
      event_id: payload.event_id,
      model: decision.model_version,
      mode: decision.mode,
      deterministic_route: decision.deterministic_route,
      shadow_route: decision.shadow_route,
      final_route: decision.final_route,
      fallback_reasons: decision.fallback_reasons,
      latency_ms: decision.latency_ms,
      error: decision.error,
    }),
  )

  return decision
}

function enrichLeadPayload(payload, decision) {
  const routeTag = `Route:${decision.final_route}`
  const existingTags = Array.isArray(payload.tags) ? payload.tags : []
  const tags = existingTags.includes(routeTag) ? existingTags : [...existingTags, routeTag]
  if (decision.gates.spam.isSpam && !tags.includes('SpamSuspect')) tags.push('SpamSuspect')
  return {
    ...payload,
    tags,
    qualified: decision.final_route === 'stage1_discovery',
    spam: decision.gates.spam.isSpam,
    intake_route: decision.final_route,
    intake_routing: decision,
  }
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function shouldSendCapi(finalPayload, isSchedule) {
  return isSchedule || (finalPayload.qualified === true && finalPayload.spam !== true)
}

export async function onRequestPost(context) {
  let payload
  try {
    payload = await context.request.json()
  } catch (err) {
    return jsonResponse({ ok: false, error: 'invalid JSON body' }, 400)
  }

  if (!payload || typeof payload.event_id !== 'string' || !payload.event_id) {
    return jsonResponse({ ok: false, error: 'event_id is required' }, 400)
  }

  const isSchedule = resolveEventName(payload) === 'Schedule'
  const decision = isSchedule ? null : await runIntakeRouting(payload, context.env || {})
  const finalPayload = decision ? enrichLeadPayload(payload, decision) : payload

  const tasks = [forwardToCrm(finalPayload, context), forwardToRebootCrm(finalPayload, context)]
  if (shouldSendCapi(finalPayload, isSchedule)) {
    tasks.unshift(sendCapiEvent(finalPayload, context))
  }

  context.waitUntil(Promise.allSettled(tasks))

  return jsonResponse(
    decision ? { ok: true, route: decision.final_route, mode: decision.mode } : { ok: true },
  )
}
