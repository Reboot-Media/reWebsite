import React, { useEffect, useState } from 'react'
import { ARC_WORKFLOW_STEPS } from '../../data/rebootContent'
import { Button, Eyebrow } from '../ui/Primitives'

function CalendarPreview() {
  const days = ['WED', 'THU', 'FRI']
  const slots = ['9:00 AM', '10:00 AM', '12:00 PM']
  return (
    <div className="mt-6 rounded-[8px] border border-white/15 bg-charcoal-900 p-4">
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10.5px] text-gray-400">
        <span>ESTIMATOR CALENDAR · EAST TEXAS</span>
        <span className="text-brass-light">CONFIRMED</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {days.map((day) => (
          <div key={day} className="space-y-2">
            <div className="font-mono text-[10px] tracking-[0.14em] text-gray-400">{day}</div>
            {slots.map((slot) => {
              const booked = day === 'THU' && slot === '10:00 AM'
              return (
                <div
                  key={`${day}-${slot}`}
                  className={`rounded-[6px] border px-2.5 py-2 text-[11px] ${
                    booked
                      ? 'border-brass bg-brass/15 text-white'
                      : 'border-white/10 bg-charcoal-950/60 text-gray-500'
                  }`}
                >
                  <div className="font-mono text-[10px]">{slot}</div>
                  {booked && (
                    <div className="mt-0.5 font-medium text-brass-light">412 Oak Ridge Dr</div>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

function StepPreviewBody({ item }) {
  if (item.type === 'sms') {
    return (
      <div className="mt-6 flex flex-col gap-3">
        <div className="max-w-[82%] self-start rounded-2xl rounded-bl-sm bg-charcoal-800 px-4 py-3 text-sm text-gray-100">
          <div>{item.outgoing}</div>
          <div className="mt-1 font-mono text-[10px] text-gray-400">Arc · Sent immediately</div>
        </div>
        <div className="max-w-[82%] self-end rounded-2xl rounded-br-sm bg-brass/25 px-4 py-3 text-sm text-white">
          <div>{item.incoming}</div>
          <div className="mt-1 text-right font-mono text-[10px] text-brass-light">Homeowner · Delivered</div>
        </div>
      </div>
    )
  }

  if (item.type === 'margin') {
    return (
      <div className="mt-6 space-y-4">
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-gray-300">Homeowner Bid</span>
            <span className="text-white">{item.bid}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-charcoal-800">
            <div className="h-full w-full bg-white/80" />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-gray-300">Materials &amp; Crew Cost (61%)</span>
            <span className="text-gray-300">{item.costs}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-charcoal-800">
            <div className="h-full bg-gray-400 transition-all duration-500" style={{ width: '61%' }} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-plum-light">Net Job Profit ({item.marginPct}% Margin)</span>
            <span className="font-semibold text-plum-light">{item.profit}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-charcoal-800">
            <div className="h-full bg-plum-light transition-all duration-500" style={{ width: `${item.marginPct}%` }} />
          </div>
        </div>
      </div>
    )
  }

  if (item.eyebrow === 'On Your Calendar') {
    return <CalendarPreview />
  }

  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[13.5px]">
        <thead>
          <tr className="border-b border-white/15 font-mono text-[11px] text-gray-400">
            {item.headers.map((h) => (
              <th key={h} className="pb-2.5 pr-5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-white/10 text-gray-100">
            {item.row.map((cell, idx) => (
              <td key={idx} className="py-3.5 pr-5">
                {cell}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function FloatingCalloutPin({ pin, isSelected, onSelect }) {
  const isLeftCard = pin.align === 'right'
  const cardPosClass = isLeftCard
    ? 'right-full mr-3 -translate-y-1/2'
    : 'left-full ml-3 -translate-y-1/2'

  return (
    <div
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
    >
      <button
        type="button"
        onClick={() => onSelect(pin.num)}
        onMouseEnter={() => onSelect(pin.num)}
        aria-label={`Pointout ${pin.num}: ${pin.label}`}
        aria-pressed={isSelected}
        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white font-mono text-[11px] font-semibold shadow-[0_6px_18px_rgba(17,24,39,0.35)] transition-transform duration-150 ${
          isSelected
            ? 'scale-110 bg-plum text-white'
            : 'bg-charcoal-950 text-white hover:scale-105 hover:bg-plum'
        }`}
      >
        {pin.num}
      </button>

      {isSelected && (
        <div
          className={`pointer-events-none absolute top-1/2 hidden w-[230px] rounded-[8px] border border-white/15 bg-charcoal-950/95 px-3.5 py-2.5 text-left text-white shadow-xl lg:block ${cardPosClass}`}
        >
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-plum-light">
            <span>0{pin.num}</span>
            <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
          </div>
          <div className="mt-1 text-xs font-medium text-white">{pin.label}</div>
          <p className="mt-0.5 text-[11.5px] leading-snug text-gray-300">{pin.detail}</p>
        </div>
      )}
    </div>
  )
}

/**
 * Animated snake-progress 4-tab workflow showcase with floating Arc screenshots and callout pins.
 */
export default function ArcShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [activePin, setActivePin] = useState(1)
  const [paused, setPaused] = useState(false)
  const [missingMedia, setMissingMedia] = useState({})
  const current = ARC_WORKFLOW_STEPS[activeIdx]
  const showScreenshot = Boolean(current.image && !missingMedia[current.image])
  const callouts = current.callouts || []

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
      setActivePin(1)
    }, 4800)
    return () => clearInterval(timer)
  }, [paused])

  const selectTab = (idx) => {
    setPaused(true)
    setActiveIdx(idx)
    setActivePin(1)
  }

  const nextStep = () => {
    setPaused(true)
    setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
    setActivePin(1)
  }

  const selectPin = (num) => {
    setPaused(true)
    setActivePin(num)
  }

  const markMissing = (src) => {
    setMissingMedia((prev) => ({ ...prev, [src]: true }))
  }

  const progressPct = ((activeIdx + 1) / ARC_WORKFLOW_STEPS.length) * 100

  return (
    <div className="mt-10">
      {/* Single-row 4-tab strip + animated snake progress line */}
      <div className="overflow-hidden rounded-[8px] border border-hairline bg-white">
        <div className="flex flex-wrap" role="tablist" aria-label="Workflow steps">
          {ARC_WORKFLOW_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(idx)}
                className={`flex-1 basis-[180px] border-r border-hairline px-5 py-3.5 text-left text-[13.5px] font-medium transition-colors last:border-r-0 ${
                  isActive
                    ? 'bg-charcoal-950 text-white'
                    : 'bg-white text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
        <div className="h-[2px] w-full bg-hairline">
          <div
            className="h-full bg-brass transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Elevated floating Arc UI screenshot + architectural callout pins */}
      {showScreenshot ? (
        <div className="mt-6 overflow-hidden rounded-[12px] border border-hairline bg-[#F4F3F1]">
          <div className="p-4 sm:p-8 lg:p-12">
            <div className="relative mx-auto max-w-[1040px]">
              <div className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_32px_80px_-20px_rgba(17,24,39,0.28),0_8px_24px_-8px_rgba(17,24,39,0.12)]">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  onError={() => markMissing(current.image)}
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              {callouts.map((pin) => (
                <FloatingCalloutPin
                  key={`${current.label}-${pin.num}`}
                  pin={pin}
                  isSelected={activePin === pin.num}
                  onSelect={selectPin}
                />
              ))}
            </div>

            {/* Structured 3-column callout legend strip for both desktop and mobile */}
            {callouts.length > 0 && (
              <div className="mx-auto mt-8 grid max-w-[1040px] gap-3 sm:grid-cols-3">
                {callouts.map((pin) => {
                  const isSelected = activePin === pin.num
                  return (
                    <button
                      key={`legend-${current.label}-${pin.num}`}
                      type="button"
                      onClick={() => selectPin(pin.num)}
                      className={`rounded-[8px] border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-plum/40 bg-white shadow-[0_10px_28px_-10px_rgba(17,24,39,0.16)]'
                          : 'border-hairline bg-white/75 hover:border-black/20 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${
                            isSelected
                              ? 'bg-plum text-white'
                              : 'bg-charcoal-950 text-white'
                          }`}
                        >
                          {pin.num}
                        </span>
                        <span className="text-[13px] font-semibold text-ink">{pin.label}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">{pin.detail}</p>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-hairline bg-white px-6 py-5 md:px-8">
            <div>
              <Eyebrow tone="light">{current.eyebrow}</Eyebrow>
              <h3 className="mt-2 font-serif text-2xl font-normal text-ink">{current.title}</h3>
              <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-ink-muted">
                {current.desc}
              </p>
            </div>
            <Button type="button" variant="outline" onClick={nextStep} className="shrink-0 px-4 py-2 text-[13px]">
              Next step ›
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[10px] border border-hairline bg-charcoal-950 p-6 text-gray-50 md:p-10">
          <div>
            <Eyebrow tone="dark">{current.eyebrow}</Eyebrow>
            <h3 className="mt-3 font-serif text-[26px] font-normal text-white md:text-[30px]">
              {current.title}
            </h3>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-gray-300">{current.desc}</p>
            <StepPreviewBody item={current} />
          </div>

          <div className="mt-8 flex items-center justify-between">
            <span className="font-mono text-[11px] text-gray-500">
              {paused ? 'Manual step' : 'Auto-playing workflow'}
            </span>
            <Button type="button" variant="white" onClick={nextStep} className="px-4 py-2 text-[13px]">
              Next ›
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
