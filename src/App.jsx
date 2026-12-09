import React, { useEffect } from 'react'
import { SITE_CONFIG } from './config/site'
import { ALL_IN_ONE_FEATURES, BID_VS_COST_LEDGER, HOMEPAGE_FAQS, PLATFORM_CAPABILITIES } from './data/rebootContent'
import { navigate } from './navigate'
import { captureAttribution } from './roofers/tracking'
import HeroSection from './components/home/HeroSection'
import PartnerFitForm from './components/home/PartnerFitForm'
import VslSection from './components/home/VslSection'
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

        {/* Below-the-fold running-roll capability strip */}
        <div id="marquee" className="overflow-hidden border-b border-hairline bg-white py-5 text-ink">
          <div className="animate-reboot-marquee flex w-max items-center gap-8">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={dup === 1}>
                {PLATFORM_CAPABILITIES.map((cap) => (
                  <React.Fragment key={`${dup}-${cap}`}>
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink">
                      {cap}
                    </span>
                    <span className="text-ink-subtle" aria-hidden="true">·</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <VslSection />

        {/* Soft 40/60 Split Photo + Bid-vs-Actual Cards */}
        <Section id="ledger" surface="white">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="relative min-h-[360px] overflow-hidden rounded-[10px] bg-charcoal-950 lg:col-span-5">
              <img
                src={SITE_CONFIG.heroPoster}
                alt="Residential roofing crew at dusk"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 rounded-[6px] border border-white/50 bg-charcoal-950/80 px-5 py-4 text-white">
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

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {BID_VS_COST_LEDGER.rows.map((row, idx) => {
                  const highlight = idx === 2
                  return (
                    <div
                      key={row.label}
                      className={`rounded-[10px] border p-5 ${
                        highlight
                          ? 'border-plum/30 bg-plum-tint'
                          : 'border-hairline bg-[#F7F7F8]'
                      }`}
                    >
                      <div className="font-serif text-xl text-ink md:text-2xl">{row.value}</div>
                      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                        {row.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Section>

        {/* Dark Charcoal 6 Distinct Capability Cards */}
        <Section id="what-we-do" surface="charcoal">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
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

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ALL_IN_ONE_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="rounded-[10px] border border-white/12 bg-charcoal-900 p-7 transition-colors hover:border-plum-light/45"
              >
                <h3 className="font-serif text-xl font-normal text-white">{feat.title}</h3>
                <div className="mt-1 font-mono text-[11px] text-plum-light">{feat.subtitle}</div>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[13.5px] text-gray-300">
                  {feat.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-plum-light" aria-hidden="true">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Soft Stone Consultation Quiz Band */}
        <section id="inquiry" className="bg-[#F4F4F2] py-20 text-ink md:py-24">
          <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 md:px-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Book a Consultation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                Let&apos;s see if we&apos;re a fit.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                Answer two quick questions about your business, and we&apos;ll open our calendar right away.
              </p>
            </div>
            <div className="lg:col-span-7">
              <PartnerFitForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
