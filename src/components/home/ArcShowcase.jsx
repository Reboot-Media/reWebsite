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

/**
 * Animated snake-progress 4-tab workflow showcase on a crisp white canvas.
 */
export default function ArcShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [missingMedia, setMissingMedia] = useState({})
  const current = ARC_WORKFLOW_STEPS[activeIdx]
  const showVideo = Boolean(current.video && !missingMedia[current.video])
  const showScreenshot = !showVideo && Boolean(current.image && !missingMedia[current.image])

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
    }, 4800)
    return () => clearInterval(timer)
  }, [paused])

  const selectTab = (idx) => {
    setPaused(true)
    setActiveIdx(idx)
  }

  const nextStep = () => {
    setPaused(true)
    setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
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

      {/* Single-focus monumental frame */}
      <div className="mt-6 overflow-hidden rounded-[10px] border border-hairline bg-charcoal-950 text-gray-50">
        {showVideo ? (
          <div className="relative">
            <video
              key={current.video}
              autoPlay
              muted
              loop
              playsInline
              poster={current.image}
              className="aspect-[16/10] w-full object-cover"
              onError={() => markMissing(current.video)}
            >
              <source src={current.video} type="video/mp4" onError={() => markMissing(current.video)} />
            </video>
            <div className="border-t border-white/15 bg-charcoal-950 px-6 py-5 md:px-8">
              <Eyebrow tone="dark">{current.eyebrow}</Eyebrow>
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">{current.title}</h3>
              <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-gray-300">{current.desc}</p>
            </div>
          </div>
        ) : showScreenshot ? (
          <div className="relative">
            <img
              src={current.image}
              alt={current.title}
              onError={() => markMissing(current.image)}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="border-t border-white/15 bg-charcoal-950 px-6 py-5 md:px-8">
              <Eyebrow tone="dark">{current.eyebrow}</Eyebrow>
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">{current.title}</h3>
              <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-gray-300">{current.desc}</p>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[360px] flex-col justify-between p-6 md:p-10">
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
    </div>
  )
}
