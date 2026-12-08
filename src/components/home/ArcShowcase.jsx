import React, { useState } from 'react'
import { ARC_WORKFLOW_STEPS } from '../../data/rebootContent'
import { Button, Eyebrow } from '../ui/Primitives'

function StepPreviewBody({ item }) {
  if (item.type === 'sms') {
    return (
      <div className="mt-5 flex flex-col gap-3">
        <div className="max-w-[85%] rounded-md border border-white/15 bg-navy-850 px-4 py-3 text-sm text-gray-100">
          <strong className="text-brass-light">Arc:</strong> {item.outgoing}
        </div>
        <div className="max-w-[85%] self-end rounded-md border border-brass/40 bg-brass/10 px-4 py-3 text-sm text-gray-100">
          <strong className="text-brass-light">Homeowner:</strong> {item.incoming}
        </div>
      </div>
    )
  }

  if (item.type === 'margin') {
    return (
      <div className="mt-6">
        <div className="flex flex-wrap justify-between gap-2 font-mono text-xs tabular-nums">
          <span>Bid: {item.bid}</span>
          <span className="text-gray-400">Costs: {item.costs}</span>
          <span className="font-semibold text-brass-light">
            Profit: {item.profit} ({item.marginPct}% Margin)
          </span>
        </div>
        <div className="mt-2.5 h-2.5 overflow-hidden rounded bg-navy-950">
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
 * Interactive 4-step Arc App Window showing Lead -> Text Back -> Calendar -> 39% Margin.
 */
export default function ArcShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = ARC_WORKFLOW_STEPS[activeIdx]

  const nextStep = () => {
    setActiveIdx((prev) => (prev + 1) % ARC_WORKFLOW_STEPS.length)
  }

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
      <div className="flex flex-col border-t border-white/15 lg:col-span-4">
        {ARC_WORKFLOW_STEPS.map((item, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`border-b border-l-2 border-white/15 px-4 py-4 text-left transition-colors duration-150 ${
                isActive
                  ? 'border-l-brass bg-navy-900 text-white'
                  : 'border-l-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              <span className="block font-mono text-[11px] text-gray-400">{item.step}</span>
              <span className="mt-1 block text-[15px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="overflow-hidden rounded-lg border border-white/15 bg-navy-900 shadow-2xl lg:col-span-8">
        <div className="flex items-center justify-between border-b border-white/15 bg-[#0D1424] px-5 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="font-mono text-[11px] text-gray-400">ARC · LIVE WORKFLOW</span>
        </div>

        <div className="flex min-h-[320px] flex-col justify-between p-6 md:p-8">
          <div>
            <Eyebrow tone="dark">{current.eyebrow}</Eyebrow>
            <h3 className="mt-3 font-serif text-[26px] font-normal text-white md:text-[28px]">
              {current.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-400">{current.desc}</p>
            <StepPreviewBody item={current} />
          </div>

          <div className="mt-6 flex justify-end">
            <Button type="button" variant="white" onClick={nextStep} className="px-4 py-2 text-[13px]">
              Next Step →
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
