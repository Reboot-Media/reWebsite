import React, { useEffect } from 'react'
import { SITE_CONFIG } from './config/site'
import { ALL_IN_ONE_FEATURES, BID_VS_COST_LEDGER, HOMEPAGE_FAQS, PLATFORM_CAPABILITIES } from './data/rebootContent'
import { navigate } from './navigate'
import { captureAttribution } from './roofers/tracking'
import HeroSection from './components/home/HeroSection'
import PartnerFitForm from './components/home/PartnerFitForm'
import { Eyebrow, Section } from './components/ui/Primitives'
import { SiteFooter, SiteHeader } from './components/ui/SiteShell'

export const FAQS = HOMEPAGE_FAQS
export { BOOK_LINK, COMPARE_LINK, Footer, Icon, Logo, SocialLinks, VISIBILITY_LINK, bodyClass, btnBase, card, col, h2Class, mutedClass, sec, wrap } from './components/legacyCompat.jsx'

export default function App() {
  useEffect(() => {
    captureAttribution()
  }, [])

  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader floating />
      <main>
        <HeroSection />

        {/* Full-Bleed Capability Strip */}
        <div className="border-b border-hairline bg-white py-7">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 md:px-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              All In One
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium text-ink">
              {PLATFORM_CAPABILITIES.map((cap, idx) => (
                <React.Fragment key={cap}>
                  <span>{cap}</span>
                  {idx < PLATFORM_CAPABILITIES.length - 1 && (
                    <span className="text-ink-subtle" aria-hidden="true">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <span className="text-[13px] text-ink-muted">Run with you.</span>
          </div>
        </div>

        {/* 021-Style 40/60 Split Photo + Bid-vs-Cost Ruled Ledger */}
        <Section id="ledger" surface="white">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="relative min-h-[360px] overflow-hidden bg-charcoal-950 lg:col-span-5">
              <img
                src={SITE_CONFIG.heroPoster}
                alt="Residential roofing crew at dusk"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 border border-white/60 bg-charcoal-950/75 px-5 py-4 text-white">
                <div className="font-serif text-4xl font-normal leading-none">
                  {BID_VS_COST_LEDGER.statCallout}
                </div>
                <div className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-gray-300">
                  {BID_VS_COST_LEDGER.statLabel}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <Eyebrow tone="light">See What Every Roof Makes</Eyebrow>
              <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                Bid vs. actual job cost, in plain numbers.
              </h2>

              <div className="mt-8 space-y-6">
                {BID_VS_COST_LEDGER.rows.map((row) => (
                  <div key={row.label}>
                    <div className="border-b border-brass pb-2 font-serif text-xl text-ink md:text-2xl">
                      {row.value}
                    </div>
                    <div className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                      {row.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Dark Charcoal 6-Item Hairline Feature Index */}
        <Section id="what-we-do" surface="charcoal">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div>
              <Eyebrow tone="dark">All-In-One Roofing Platform</Eyebrow>
              <h2 className="mt-3.5 max-w-[680px] font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white [text-wrap:balance]">
                Every piece of the roofing back office. In one system.
              </h2>
            </div>
            <a
              href="/platform"
              onClick={(e) => {
                e.preventDefault()
                navigate('/platform')
              }}
              className="border-b border-white/30 pb-0.5 text-sm font-medium text-gray-200 transition-colors hover:border-white hover:text-white"
            >
              Explore full platform ›
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            {ALL_IN_ONE_FEATURES.map((feat) => (
              <div key={feat.title} className="border-b border-white/15 py-8 md:pr-8">
                <h3 className="font-serif text-xl font-normal text-white">{feat.title}</h3>
                <div className="mt-1 font-mono text-[11px] text-gray-400">{feat.subtitle}</div>
                <ul className="mt-4 space-y-1.5 text-[13.5px] text-gray-300">
                  {feat.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-brass" aria-hidden="true">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Crisp White Partnership Inquiry Band */}
        <Section id="inquiry" surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Start a Conversation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                Let&apos;s talk roofing.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                Tell us a little about your company and where you work. We&apos;ll reach out to set up a quick, no-pressure call.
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
