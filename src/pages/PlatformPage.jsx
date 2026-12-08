import React from 'react'
import ArcShowcase from '../components/home/ArcShowcase'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

const LIVE_TODAY = [
  { item: 'Local homeowner search capture & call routing', label: 'ACQUISITION' },
  { item: 'Instant text & email back with calendar booking', label: 'FOLLOW-UP' },
  { item: 'Arc job pipeline, estimates & property photo records', label: 'BACK OFFICE' },
  { item: 'Bid vs. actual material & crew cost tracking', label: 'PROFITABILITY' },
]

const AS_VALIDATED = [
  { item: 'Bookkeeping & accounting sync', label: 'CONNECTED ONCE READY' },
  { item: 'Storm territory prospecting', label: 'ENABLED BY MARKET' },
]

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-white/10 bg-charcoal-950 py-20 text-gray-50 md:py-28">
          <img
            src="/media/hero-platform.jpg"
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
            <Eyebrow tone="dark">The Platform</Eyebrow>
            <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
              See how the system runs from first call to finished roof.
            </h1>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-gray-300">
              One connected workflow for leads, follow-up, job records, and real job-level profit—built for residential roofing teams.
            </p>
          </div>
        </section>

        {/* Crisp white tonal snap into single-row 4-tab ArcShowcase */}
        <Section id="see-it-live" surface="white">
          <Eyebrow tone="light">See It Live</Eyebrow>
          <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal text-ink">
            Four steps. One system.
          </h2>
          <ArcShowcase />
        </Section>

        {/* 021-style ruled-line scope breakdown */}
        <Section id="scope" surface="charcoal">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow tone="dark">Live on Day One</Eyebrow>
              <div className="mt-6 space-y-6">
                {LIVE_TODAY.map((row) => (
                  <div key={row.label}>
                    <div className="border-b border-brass pb-2 font-serif text-xl text-white">
                      {row.item}
                    </div>
                    <div className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-gray-400">
                      {row.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <Eyebrow tone="dark">Connected As Validated</Eyebrow>
              <div className="mt-6 space-y-6">
                {AS_VALIDATED.map((row) => (
                  <div key={row.label}>
                    <div className="border-b border-white/25 pb-2 font-serif text-xl text-gray-200">
                      {row.item}
                    </div>
                    <div className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-gray-400">
                      {row.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="margin" surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Start a Conversation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-3xl font-normal text-ink">
                See how Arc fits your shop.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Tell us about your team and we&apos;ll walk you through a live setup.
              </p>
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
