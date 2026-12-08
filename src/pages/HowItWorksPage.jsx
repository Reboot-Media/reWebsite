import React, { useState } from 'react'
import { ROOFER_DAY_DATA } from '../data/rebootContent'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

const ONBOARDING_PHASES = [
  {
    title: 'Getting Set Up',
    detail: 'We connect your service areas, estimator calendar, and job pipeline in Arc.',
    deliverables: ['Service-area ZIP routing', 'Estimator calendar sync', 'Arc pipeline configured'],
  },
  {
    title: 'Going Live',
    detail: 'Homeowner inquiries start flowing in with instant text-back and inspection booking.',
    deliverables: ['Local search capture live', 'Instant SMS & email follow-up', 'Booked inspections on calendar'],
  },
  {
    title: 'Ongoing Partner Support',
    detail: 'We keep follow-ups, photo records, and job-cost numbers clean while your crews build.',
    deliverables: ['Estimate follow-up reminders', 'Address-organized job photos', 'Bid vs. actual job margin'],
  },
]

export default function HowItWorksPage() {
  const [mode, setMode] = useState('with')
  const [phaseIdx, setPhaseIdx] = useState(0)
  const cards = ROOFER_DAY_DATA[mode]
  const activePhase = ONBOARDING_PHASES[phaseIdx]

  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-white/10 bg-charcoal-950 py-20 text-gray-50 md:py-28">
          <img
            src="/media/hero-how-it-works.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(20,20,19,0.55) 0%, rgba(20,20,19,0.88) 100%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-[1240px] px-5 md:px-10">
            <Eyebrow tone="dark">How It Works</Eyebrow>
            <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
              Simple to start. Built to run without you chasing it.
            </h1>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
              You handle the roofs, crews, and closing. We handle the office side behind the scenes.
            </p>
          </div>
        </section>

        <Section surface="white">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow tone="light">A Roofer&apos;s Real Day</Eyebrow>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-ink">
                See how your day changes.
              </h2>
            </div>
            <div className="inline-flex overflow-hidden rounded-[6px] border border-hairline bg-white">
              <button
                type="button"
                onClick={() => setMode('with')}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  mode === 'with' ? 'bg-charcoal-950 text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                With Reboot
              </button>
              <button
                type="button"
                onClick={() => setMode('alone')}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  mode === 'alone' ? 'bg-charcoal-950 text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Running It Alone
              </button>
            </div>
          </div>

          <div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <div key={`${mode}-${c.time}`} className="border-t border-hairline pt-5 transition-opacity duration-200">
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

          {/* Interactive 3-step onboarding selector */}
          <div className="mt-12">
            <Eyebrow tone="dark">How We Roll Out Together</Eyebrow>
            <div className="mt-5 flex flex-wrap overflow-hidden rounded-t-[8px] border border-white/15">
              {ONBOARDING_PHASES.map((phase, idx) => {
                const active = idx === phaseIdx
                return (
                  <button
                    key={phase.title}
                    type="button"
                    onClick={() => setPhaseIdx(idx)}
                    className={`flex-1 basis-[200px] border-r border-white/15 px-5 py-3.5 text-left text-sm font-medium transition-colors last:border-r-0 ${
                      active ? 'bg-white text-charcoal-950' : 'bg-charcoal-950 text-gray-300 hover:text-white'
                    }`}
                  >
                    {phase.title}
                  </button>
                )
              })}
            </div>
            <div className="rounded-b-[8px] border border-t-0 border-white/15 bg-charcoal-900 p-6 md:p-8">
              <p className="max-w-[60ch] text-base leading-relaxed text-gray-200">{activePhase.detail}</p>
              <ul className="mt-5 grid gap-3 border-t border-white/10 pt-5 text-sm text-gray-300 sm:grid-cols-3">
                {activePhase.deliverables.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span className="text-brass" aria-hidden="true">—</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Book a Consultation</Eyebrow>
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
