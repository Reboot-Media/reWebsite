import React, { useState } from 'react'
import { DIVISION_OF_LABOR, ROOFER_DAY_DATA, VENDOR_STACK_MODULES } from '../data/rebootContent'
import { navigate } from '../navigate'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

const ONBOARDING_PHASES = [
  {
    title: 'Getting Set Up',
    detail: 'We connect your service areas, supplier accounts, bookkeeping, insurance, and estimator calendar inside Arc.',
    deliverables: ['Service-area ZIP & marketing routing', 'Arc CRM & calendar sync', 'Supplier, permits & COI stack linked'],
  },
  {
    title: 'Going Live (2 Business Days)',
    detail: 'We get you live inside Arc within 2 business days—your marketing, instant text-back, and inspection booking start running right away.',
    deliverables: ['Live inside Arc in 2 business days', 'Instant SMS & email follow-up', 'Exclusive inspections on calendar'],
  },
  {
    title: 'Ongoing Operations',
    detail: 'We run your Xactimate submittals, materials procurement, roll-offs, permitting, financing, and bookkeeping while you run roofs.',
    deliverables: ['Xactimate & carrier submittals', 'Materials, permits & roll-offs', 'Monthly job-level P&L & compliance'],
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
            <Eyebrow tone="dark">What We Do</Eyebrow>
            <h1 className="mt-4 max-w-[820px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
              We bring the jobs and run the entire vendor stack.
            </h1>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-gray-300">
              Not another software login to babysit. Reboot runs your marketing, Arc CRM, Xactimate, bookkeeping, materials, permits, roll-offs, and compliance—all under one roof.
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
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div>
              <Eyebrow tone="dark">Strictly Divided</Eyebrow>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-white">
                You run the roofs. Reboot runs everything else.
              </h2>
            </div>
            <a
              href="/arc"
              onClick={(e) => {
                e.preventDefault()
                navigate('/arc')
              }}
              className="border-b border-plum-light/50 pb-0.5 text-sm font-medium text-plum-light transition-colors hover:border-plum-light hover:text-white"
            >
              See your day-to-day inside Arc ›
            </a>
          </div>

          <div className="mt-8 grid gap-8 border-b border-white/15 pb-12 md:grid-cols-2">
            <div className="rounded-[10px] border border-white/12 bg-charcoal-900 p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-400">
                Strictly What You Do
              </div>
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">Field, Sales &amp; Production</h3>
              <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm text-gray-300">
                {DIVISION_OF_LABOR.youRun.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-gray-500" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[10px] border border-plum-light/35 bg-charcoal-900 p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum-light">
                Everything Reboot Runs
              </div>
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">Acquisition, Office &amp; Vendor Stack</h3>
              <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm text-gray-200">
                {DIVISION_OF_LABOR.weRun.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-plum-light" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Complete 9-module MSO Vendor Stack Grid — bullets only, fits one desktop screen, swipeable on mobile */}
          <div className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow tone="dark">The Entire Vendor Stack</Eyebrow>
                <h2 className="mt-2 font-serif text-[clamp(1.65rem,2.5vw,2.2rem)] font-normal text-white">
                  Peace of mind. Zero vendor juggling.
                </h2>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-plum-light md:hidden">
                Swipe cards →
              </span>
            </div>

            <div className="-mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-3.5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
              {VENDOR_STACK_MODULES.map((mod) => (
                <div
                  key={mod.title}
                  className="w-[82%] max-w-[310px] shrink-0 snap-center rounded-[10px] border border-white/12 bg-charcoal-900 p-4 md:w-auto md:max-w-none"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-plum-light">
                    {mod.category}
                  </div>
                  <h3 className="mt-1 font-serif text-[17px] font-normal text-white">{mod.title}</h3>
                  {mod.bullets && (
                    <ul className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2.5 text-[12.5px] leading-snug text-gray-300">
                      {mod.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-plum-light" aria-hidden="true">—</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Bright White Onboarding Section */}
        <Section id="onboarding" surface="white">
          <Eyebrow tone="light">Onboarding</Eyebrow>
          <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-ink">
            Go live inside Arc within 2 business days.
          </h2>
          <div className="mt-6 flex flex-wrap overflow-hidden rounded-t-[8px] border border-hairline">
            {ONBOARDING_PHASES.map((phase, idx) => {
              const active = idx === phaseIdx
              return (
                <button
                  key={phase.title}
                  type="button"
                  onClick={() => setPhaseIdx(idx)}
                  className={`flex-1 basis-[200px] border-r border-hairline px-5 py-3.5 text-left text-sm font-medium transition-colors last:border-r-0 ${
                    active ? 'bg-charcoal-950 text-white' : 'bg-[#F8F8F7] text-ink-muted hover:text-ink'
                  }`}
                >
                  {phase.title}
                </button>
              )
            })}
          </div>
          <div className="rounded-b-[8px] border border-t-0 border-hairline bg-[#F8F8F7] p-6 md:p-8">
            <p className="max-w-[64ch] text-base leading-relaxed text-ink">{activePhase.detail}</p>
            <ul className="mt-5 grid gap-3 border-t border-hairline pt-5 text-sm text-ink-muted sm:grid-cols-3">
              {activePhase.deliverables.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-plum" aria-hidden="true">—</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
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
