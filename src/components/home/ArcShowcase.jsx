import React, { useState } from 'react'
import { ARC_WORKFLOW_STEPS } from '../../data/rebootContent'
import { Button, Eyebrow } from '../ui/Primitives'

function StepPreviewBody({ item }) {
  if (item.type === 'sms') {
    return (
      <div className="mt-6 flex flex-col gap-3">
        <div className="max-w-[85%] border border-white/15 bg-charcoal-850 px-4 py-3 text-sm text-gray-100">
          <strong className="text-brass-light">Arc:</strong> {item.outgoing}
        </div>
        <div className="max-w-[85%] self-end border border-brass/40 bg-brass/10 px-4 py-3 text-sm text-gray-100">
          <strong className="text-brass-light">Homeowner:</strong> {item.incoming}
        </div>
      </div>
    )
  }

  if (item.type === 'margin') {
    return (
      <div className="mt-8">
        <div className="flex flex-wrap justify-between gap-2 font-mono text-xs tabular-nums">
          <span>Bid: {item.bid}</span>
          <span className="text-gray-400">Costs: {item.costs}</span>
          <span className="font-semibold text-brass-light">
            Profit: {item.profit} ({item.marginPct}% Margin)
          </span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden bg-charcoal-950">
          <div className="h-full bg-brass" style={{ width: `${item.marginPct}%` }} />
        </div>
      </div>
    )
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
          <tr className="border-b border-white/5 text-gray-100">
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
 * Palantir-inspired single-row 4-tab showcase on a crisp light canvas.
 * Renders real Arc/Rotato screenshots when dropped into public/media/,
 * falling back cleanly to the interactive dark-charcoal workflow frame.
 */
export default function ArcShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [missingImages, setMissingImages] = useState({})
  const current = ARC_WORKFLOW_STEPS[activeIdx]
  const showScreenshot = Boolean(current.image && !missingImages[current.image])

  const nextStep = () => {
    setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
  }

  const markMissing = (src) => {
    setMissingImages((prev) => ({ ...prev, [src]: true }))
  }

  return (
    <div className="mt-10">
      {/* Single-row 4-tab strip */}
      <div className="flex flex-wrap border border-hairline bg-white" role="tablist" aria-label="Workflow steps">
        {ARC_WORKFLOW_STEPS.map((item, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(idx)}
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

      {/* Single-focus monumental frame */}
      <div className="mt-6 border border-hairline bg-charcoal-950 text-gray-50">
        {showScreenshot ? (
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
          <div className="flex min-h-[340px] flex-col justify-between p-6 md:p-10">
            <div>
              <Eyebrow tone="dark">{current.eyebrow}</Eyebrow>
              <h3 className="mt-3 font-serif text-[26px] font-normal text-white md:text-[30px]">
                {current.title}
              </h3>
              <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-gray-300">{current.desc}</p>
              <StepPreviewBody item={current} />
            </div>

            <div className="mt-8 flex justify-end">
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
