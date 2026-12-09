import React, { useEffect, useState } from 'react'
import { ARC_WORKFLOW_STEPS } from '../../data/rebootContent'
import { navigate } from '../../navigate'
import { Button, Eyebrow } from '../ui/Primitives'

function FloatingCalloutPin({ pin, isSelected, onSelect }) {
  if (typeof pin.x !== 'number' || typeof pin.y !== 'number') return null
  return (
    <button
      type="button"
      onClick={() => onSelect(pin.num)}
      onMouseEnter={() => onSelect(pin.num)}
      aria-label={`Pointout ${pin.num}: ${pin.label}`}
      aria-pressed={isSelected}
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
      className={`absolute z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white font-mono text-[10px] font-semibold shadow-[0_6px_18px_rgba(17,24,39,0.35)] transition-transform duration-150 ${
        isSelected
          ? 'scale-110 bg-plum text-white'
          : 'bg-charcoal-950 text-white hover:scale-105 hover:bg-plum'
      }`}
    >
      {pin.num}
    </button>
  )
}

function SatelliteQuotePreview() {
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-white p-5 text-ink">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
            Arc Instant Estimator
          </div>
          <div className="text-sm font-semibold text-ink">1409 Post Rd · Kyle, TX 78640</div>
        </div>
        <span className="rounded-full bg-plum-tint px-2.5 py-1 font-mono text-[10px] font-semibold text-plum">
          SATELLITE LOCKED
        </span>
      </div>

      <div className="my-3 grid flex-1 grid-cols-12 gap-4">
        <div className="relative col-span-7 overflow-hidden rounded-[8px] border border-hairline bg-[#1D2420] p-4 text-white">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <svg viewBox="0 0 280 160" className="relative z-10 h-full w-full" aria-hidden="true">
            <polygon
              points="40,120 95,42 185,42 242,118 190,118 175,92 105,92 88,120"
              fill="rgba(91,58,112,0.35)"
              stroke="#B89CCF"
              strokeWidth="2.5"
            />
            <line x1="95" y1="42" x2="185" y2="42" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="140" y1="42" x2="140" y2="92" stroke="#B89CCF" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
          <div className="absolute bottom-3 left-3 rounded bg-charcoal-950/85 px-2.5 py-1 font-mono text-[10px] text-gray-200">
            32.0 SQ · 7/12 PITCH
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between space-y-2">
          <div className="rounded-[8px] border border-hairline bg-[#F8F8F7] p-3">
            <div className="font-mono text-[10px] text-ink-subtle">ARCHITECTURAL SHINGLE</div>
            <div className="mt-1 font-serif text-xl text-ink">$15,800 – $17,400</div>
          </div>
          <div className="rounded-[8px] border border-plum/35 bg-plum-tint p-3">
            <div className="font-mono text-[10px] text-plum">CLASS 4 IMPACT</div>
            <div className="mt-1 font-serif text-xl text-ink">$18,900 – $20,600</div>
          </div>
          <div className="rounded-[8px] border border-hairline bg-charcoal-950 px-3 py-2 text-center text-xs font-medium text-white">
            Book Free On-Roof Inspection →
          </div>
        </div>
      </div>
    </div>
  )
}

function RoofReportPreview() {
  const metrics = [
    { label: 'Total Roof Area', val: '3,240 sq ft' },
    { label: 'Predominant Pitch', val: '7/12' },
    { label: 'Ridges & Hips', val: '118 ft' },
    { label: 'Valleys & Eaves', val: '164 ft' },
  ]
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-white p-5 text-ink">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
            Arc Roof Measurement Report
          </div>
          <div className="text-sm font-semibold text-ink">Brooks Residence · 814 Plum Creek Dr</div>
        </div>
        <span className="rounded bg-charcoal-950 px-2.5 py-1 font-mono text-[10px] text-white">
          34.8 SQ W/ 10% WASTE
        </span>
      </div>

      <div className="my-3 grid flex-1 grid-cols-12 gap-4">
        <div className="col-span-6 flex items-center justify-center rounded-[8px] border border-hairline bg-[#F8F8F7] p-3">
          <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
            <polygon points="30,130 90,35 160,35 215,130" fill="#FFFFFF" stroke="#111827" strokeWidth="1.75" />
            <line x1="90" y1="35" x2="160" y2="35" stroke="#5B3A70" strokeWidth="3" />
            <line x1="90" y1="35" x2="125" y2="130" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="160" y1="35" x2="125" y2="130" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="114" y="27" fontSize="10" fill="#5B3A70" fontFamily="monospace">7/12</text>
            <text x="54" y="102" fontSize="10" fill="#4B5563" fontFamily="monospace">F1 · 1,420</text>
            <text x="148" y="102" fontSize="10" fill="#4B5563" fontFamily="monospace">F2 · 1,820</text>
          </svg>
        </div>
        <div className="col-span-6 grid grid-cols-2 gap-2.5">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-[8px] border border-hairline bg-[#F8F8F7] p-3">
              <div className="font-mono text-[10px] uppercase text-ink-subtle">{m.label}</div>
              <div className="mt-1 font-serif text-xl text-ink">{m.val}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-hairline pt-2.5 font-mono text-[11px] text-ink-muted">
        <span>35 Bundles · 4 Roll-Offs · Ice &amp; Water Included</span>
        <span className="font-semibold text-plum">Ready for Xactimate &amp; Supplier PO</span>
      </div>
    </div>
  )
}

function ProposalBuilderPreview() {
  const tiers = [
    { name: 'Good · Architectural', price: '$16,200', mo: '$219/mo', active: false },
    { name: 'Better · Class 4 Impact', price: '$18,400', mo: '$249/mo', active: true },
    { name: 'Best · Standing Seam', price: '$24,900', mo: '$338/mo', active: false },
  ]
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-white p-5 text-ink">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
            Interactive Homeowner Proposal
          </div>
          <div className="text-sm font-semibold text-ink">David &amp; Sarah Miller · 2602 Hazel Ln</div>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700">
          FINANCING READY
        </span>
      </div>

      <div className="my-3 grid flex-1 grid-cols-3 gap-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`flex flex-col justify-between rounded-[8px] border p-3.5 ${
              t.active ? 'border-plum bg-plum-tint' : 'border-hairline bg-[#F8F8F7]'
            }`}
          >
            <div>
              <div className="font-mono text-[10px] uppercase text-ink-subtle">{t.name}</div>
              <div className="mt-2 font-serif text-2xl text-ink">{t.price}</div>
              <div className="mt-1 font-mono text-[11px] text-plum">or {t.mo}</div>
            </div>
            <div
              className={`mt-3 rounded py-1.5 text-center text-[11px] font-medium ${
                t.active ? 'bg-charcoal-950 text-white' : 'border border-hairline bg-white text-ink'
              }`}
            >
              {t.active ? 'Selected Option' : 'Compare'}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-[8px] bg-charcoal-950 px-4 py-2.5 text-xs text-white">
        <span>Digital E-Signature + Deposit + Permitting Trigger</span>
        <span className="font-mono text-[11px] text-plum-light">SIGN &amp; SCHEDULE →</span>
      </div>
    </div>
  )
}

function ArcPreviewSurface({ step, activePin, onSelectPin, onImageError }) {
  const callouts = step.callouts || []
  if (step.uiPreview === 'satellite') {
    return (
      <div className="overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_24px_60px_-16px_rgba(17,24,39,0.22)]">
        <SatelliteQuotePreview />
      </div>
    )
  }
  if (step.uiPreview === 'report') {
    return (
      <div className="overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_24px_60px_-16px_rgba(17,24,39,0.22)]">
        <RoofReportPreview />
      </div>
    )
  }
  if (step.uiPreview === 'proposals') {
    return (
      <div className="overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_24px_60px_-16px_rgba(17,24,39,0.22)]">
        <ProposalBuilderPreview />
      </div>
    )
  }
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_24px_60px_-16px_rgba(17,24,39,0.22)]">
        <img
          key={step.image}
          src={step.image}
          alt={step.title}
          onError={() => onImageError(step.image)}
          className="block aspect-[16/10] w-full object-cover object-top"
        />
      </div>
      {callouts.map((pin) => (
        <FloatingCalloutPin
          key={`${step.label}-${pin.num}`}
          pin={pin}
          isSelected={activePin === pin.num}
          onSelect={onSelectPin}
        />
      ))}
    </div>
  )
}

/**
 * Condensed Roofr-inspired 7-tab Arc showcase designed to fit comfortably in one desktop viewport.
 */
export default function ArcShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [activePin, setActivePin] = useState(1)
  const [paused, setPaused] = useState(false)
  const [missingMedia, setMissingMedia] = useState({})
  const current = ARC_WORKFLOW_STEPS[activeIdx]
  const callouts = current.callouts || []
  const hasVisual = Boolean(current.uiPreview || (current.image && !missingMedia[current.image]))

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
      setActivePin(1)
    }, 5200)
    return () => clearInterval(timer)
  }, [paused])

  const selectTab = (idx) => {
    setPaused(true)
    setActiveIdx(idx)
    setActivePin(1)
  }

  const selectPin = (num) => {
    setPaused(true)
    setActivePin(num)
  }

  const markMissing = (src) => {
    setMissingMedia((prev) => ({ ...prev, [src]: true }))
  }

  return (
    <div className="mt-6">
      {/* Condensed 7-pill Roofr-style tab strip */}
      <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Arc platform views">
        {ARC_WORKFLOW_STEPS.map((item, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectTab(idx)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? 'border-charcoal-950 bg-charcoal-950 text-white'
                  : 'border-hairline bg-white text-ink hover:border-charcoal-950/40'
              }`}
            >
              {item.pill || item.label}
            </button>
          )
        })}
      </div>

      {/* Single-viewport 2-column split: condensed copy + pointouts on left, floating screenshot/UI on right */}
      {hasVisual && (
        <div className="mt-6 rounded-[14px] border border-hairline bg-[#F4F3F1] p-5 sm:p-7 lg:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">{current.eyebrow}</Eyebrow>
              <h3 className="mt-2 font-serif text-[clamp(1.5rem,2.2vw,2.05rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                {current.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">{current.desc}</p>

              {callouts.length > 0 && (
                <div className="mt-4 space-y-2">
                  {callouts.map((pin) => {
                    const isSelected = activePin === pin.num
                    return (
                      <button
                        key={`legend-${current.label}-${pin.num}`}
                        type="button"
                        onClick={() => selectPin(pin.num)}
                        className={`w-full rounded-[8px] border px-3 py-2 text-left transition-all ${
                          isSelected
                            ? 'border-plum/45 bg-white shadow-[0_8px_22px_-10px_rgba(17,24,39,0.16)]'
                            : 'border-hairline bg-white/70 hover:border-black/20 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[9.5px] font-semibold ${
                              isSelected ? 'bg-plum text-white' : 'bg-charcoal-950 text-white'
                            }`}
                          >
                            {pin.num}
                          </span>
                          <span className="text-[12.5px] font-semibold text-ink">{pin.label}</span>
                        </div>
                        <p className="mt-1 pl-6 text-[11.5px] leading-snug text-ink-muted">{pin.detail}</p>
                      </button>
                    )
                  })}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => navigate('/#inquiry')}
                  className="px-4 py-2 text-[13px]"
                >
                  Book a Consultation
                </Button>
                <a
                  href="/what-we-do"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate('/what-we-do')
                  }}
                  className="text-[13px] font-medium text-ink transition-colors hover:text-plum"
                >
                  See full vendor stack →
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ArcPreviewSurface
                step={current}
                activePin={activePin}
                onSelectPin={selectPin}
                onImageError={markMissing}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
