import React, { useState } from 'react'
import { ROOFER_DAY_DATA } from '../data/rebootContent'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

const ONBOARDING_PHASES = [
  {
    title: 'Getting Set Up',
    detail: 'We connect your service areas, estimator calendar, and job pipeline in Arc.',
  },
  {
    title: 'Going Live',
    detail: 'Homeowner inquiries start flowing in with instant text-back and inspection booking.',
  },
  {
    title: 'Ongoing Partner Support',
    detail: 'We keep follow-ups, photo records, and job-cost numbers clean while your crews build.',
  },
]

export default function HowItWorksPage() {
  const [mode, setMode] = useState('with')
  const cards = ROOFER_DAY_DATA[mode]

  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <Section surface="charcoal" className="py-16 md:py-24">
          <Eyebrow tone="dark">How It Works</Eyebrow>
          <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
            Simple to start. Built to run without you chasing it.
          </h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
            You handle the roofs, crews, and closing. We handle the office side behind the scenes.
          </p>
        </Section>

        <Section surface="white">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow tone="light">A Roofer&apos;s Real Day</Eyebrow>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-ink">
                See how your day changes.
              </h2>
            </div>
            <div className="inline-flex border border-hairline bg-white">
              <button
                type="button"
                onClick={() => setMode('with')}
                className={`rounded-none px-4 py-2 text-xs font-medium transition-colors ${
                  mode === 'with' ? 'bg-charcoal-950 text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                With Reboot
              </button>
              <button
                type="button"
                onClick={() => setMode('alone')}
                className={`rounded-none px-4 py-2 text-xs font-medium transition-colors ${
                  mode === 'alone' ? 'bg-charcoal-950 text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Running It Alone
              </button>
            </div>
          </div>

          <div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <div key={c.time} className="border-t border-hairline pt-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-brass">{c.time}</div>
                <h3 className="mt-2 font-serif text-xl font-normal text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section surface="charcoal">
          <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-2">
            <div className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-2xl font-normal text-white">You Handle the Roofs</h3>
              <ul className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm text-gray-300">
                <li>On-roof inspections and closing homeowners</li>
                <li>Production, crews, materials, and quality work</li>
                <li>Answering your phone and running your team</li>
              </ul>
            </div>
            <div className="border-t border-white/15 pt-6">
              <h3 className="font-serif text-2xl font-normal text-white">We Handle the Office Side</h3>
              <ul className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm text-gray-300">
                <li>Bringing in local homeowners looking for a roofer</li>
                <li>Following up right away and booking inspections</li>
                <li>Keeping Arc organized and tracking job numbers</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {ONBOARDING_PHASES.map((phase) => (
              <div key={phase.title} className="border-t border-brass/50 pt-5">
                <h4 className="font-serif text-xl font-normal text-white">{phase.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{phase.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Start a Conversation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-3xl font-normal text-ink">
                Ready to get out of the office?
              </h2>
            </div>
            <div className="lg:col-span-7">
              <PartnerFitForm />
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </div>
  )
}
