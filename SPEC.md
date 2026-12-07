# SPEC — RBT-13 / Jev Phase 1B: `/roofers` 3-Offer Intake Router

> **Repo:** `~/dev/reboot-website` (`Reboot-Media/reWebsite`)
> **Worktree / Branch:** `.claude/worktrees/rbt-13-jev-intake-router` (`feat/rbt-13-jev-intake-router` from `origin/main` `a38c2c5`)
> **Model:** `jev-1.14.0` via TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`, never `jev-latest`)
> **Goal:** Upgrade the `/roofers` 3-step pre-qualification Cloudflare Pages Function (`functions/api/lead.js`) and UI (`src/roofers/PreQualForm.jsx`) to route inbound roofers across 3 offers (`stage1_discovery`, `arc_standalone`, `nurture`) with deterministic code-owned hard gates, fail-open `jev-1.14.0` classification (shadow-first), cyclomatic complexity `<= 10`, and mutation testing.

---

## 1. Non-Goals & Constraints
- Do **not** commit, push, merge, or deploy to Cloudflare Pages.
- Keep `TYPESAFE_API_KEY`, `LEGACY_HOLDCO_ZIPS`, `JEV_SHADOW_ENABLED`, and `JEV_INTAKE_MODE` in Cloudflare Pages environment variables (never committed, never `VITE_`-prefixed, never logged).
- Keep cyclomatic complexity `<= 10` per function in `src/roofers/intakeRouter.js`, `functions/_shared/jevClient.js`, and `functions/api/lead.js`.
- Enforce plain-language roofer copy externally: **never** use the words `"MSO"` or `"agency"` / `"agencies"` in any user-facing copy.

---

## 2. Deterministic Hard Gates (Code-Owned)
All hard gates live strictly in `src/roofers/intakeRouter.js`:
1. **Bot / Spam Validation (`evaluateSpamGate`):**
   - Flags `spam === true`, non-empty honeypot `referral_code`, missing both `email` and `phone`, or finite numeric `submission_ms < 1500` (`submission_ms >= 0`).
   - Spam submits route to `nurture`, still reach CRM tagged `SpamSuspect`, and **never** fire Meta CAPI/Pixel events.
2. **Authority Gate (`decisionMaker === 'No'`):**
   - Routes to `nurture`.
3. **Revenue Floor (`evaluateRevenueGate`):**
   - `$1M+` required for `stage1_discovery` (`$1M–$3M`, `$3M–$5M`, `$5M+`, or numeric `>= 1_000_000`).
   - `Under $500K`, `$500K–$1M`, numeric `< 1_000_000`, or unknown/empty -> `arc_standalone`.
4. **Territory ZIP Lock (`evaluateTerritoryGate`):**
   - Extracts normalized 5-digit US ZIP from `zipCode || zip || postalCode || city`.
   - Checks membership in `LEGACY_HOLDCO_ZIPS` (or `LOCKED_TERRITORY_ZIPS` fallback) env CSV.
   - Locked ZIPs route to `arc_standalone` so they never conflict with Legacy HoldCo ZIPs.

---

## 3. TypeSafe `jev-1.14.0` Integration (Fail-Open, Shadow-First)
- **Client (`functions/_shared/jevClient.js`):**
  - `POST https://api.typesafe.ai/v1/systemone` with `model: "jev-1.14.0"`, `AbortSignal.timeout(3000)`.
  - Fail-open on missing `TYPESAFE_API_KEY`, timeout, non-2xx, or malformed JSON.
- **Heads (Choice + Bool + `0.65` confidence floor):**
  - `niche_fit` (choice): `residential_replacement | commercial | hybrid | non_roofer`
  - `intent_route` (choice): `stage1_discovery | arc_standalone | nurture`
  - `is_residential_replacement` (bool)
  - `has_immediate_buying_intent` (bool)
- **Shadow vs Active (`JEV_INTAKE_MODE`):**
  - Default `shadow`: `final_route` = `deterministic_route`; Jev decision logged as `[lead:jev_shadow]` and attached to CRM payload.
  - `active`: Jev can refine an open-territory `$1M+` decision-maker (`non_roofer` -> `nurture`, `commercial` or `is_residential_replacement === false` -> `arc_standalone`, or `intent_route` when confident), but can **never** promote a hard-gated lead into `stage1_discovery`.

---

## 4. 3 Routes & Plain-Language Roofer Copy
- `stage1_discovery`: Stage 1 Discovery Calendly (`$5K setup + $3K+/mo` direct Google Ads, `24+ qualified inspections` safety net).
- `arc_standalone`: Arc Standalone Downsell (`$2K setup + $1K/mo` Arc CRM & Estimate System for sub-`$1M` roofers or locked-territory overflow).
- `nurture`: Plain-language next steps.

---

## 5. Verification Commands (Done-When)
```bash
npm run lint:complexity
node scripts/check-lead-attribution.mjs
node scripts/lead.property.check.mjs
node src/roofers/validate.check.mjs
node src/roofers/validate.property.check.mjs
node scripts/intakeRouter.check.mjs
npm run test:mutate:intake
npm run build
python3 ~/.claude/hooks/gate_run.py --worktree /Users/kendallreid/dev/reboot-website/.claude/worktrees/rbt-13-jev-intake-router --base origin/main --pre-pr
```
