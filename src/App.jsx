import React, { useEffect } from 'react'
import { SITE_CONFIG } from './config/site'
import { ALL_IN_ONE_FEATURES, BID_VS_COST_LEDGER, DIVISION_OF_LABOR, HOMEPAGE_FAQS, PLATFORM_CAPABILITIES } from './data/rebootContent'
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

        {/* MSO Division of Labor: You Run the Roofs vs. We Run Everything Else */}
        <Section id="mso-model" surface="charcoal">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
            <div>
              <Eyebrow tone="dark">Full-Service Roofer MSO</Eyebrow>
              <h2 className="mt-3.5 max-w-[740px] font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white [text-wrap:balance]">
                You run the roofs. We run everything else.
              </h2>
            </div>
            <a
              href="/what-we-do"
              onClick={(e) => {
                e.preventDefault()
                navigate('/what-we-do')
              }}
              className="border-b border-white/30 pb-0.5 text-sm font-medium text-gray-200 transition-colors hover:border-white hover:text-white"
            >
              See full vendor stack ›
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[10px] border border-white/12 bg-charcoal-900 p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-400">
                Strictly What You Do
              </div>
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">
                Roofing, Crews &amp; Closing
              </h3>
              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-[14px] text-gray-300">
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
              <h3 className="mt-2 font-serif text-2xl font-normal text-white">
                Jobs, Arc &amp; The Entire Vendor Stack
              </h3>
              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-[14px] text-gray-200">
                {DIVISION_OF_LABOR.weRun.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-plum-light" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Soft 40/60 Split Arc Money Dashboard + Bid-vs-Actual Cards */}
        <Section id="ledger" surface="white">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center rounded-[12px] border border-hairline bg-[#F4F3F1] p-4 sm:p-5 lg:col-span-6">
              <div className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_24px_60px_-16px_rgba(17,24,39,0.22)]">
                <img
                  src="/media/arc-margin.webp"
                  alt="Arc Money & Job Costing dashboard showing bid vs. actual job margins"
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                  Arc · Money &amp; Job Costing
                </span>
                <span className="rounded-full bg-plum-tint px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-plum">
                  {BID_VS_COST_LEDGER.statCallout} · {BID_VS_COST_LEDGER.statLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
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

        {/* Dark Charcoal 6 Distinct MSO Stack Cards */}
        <Section id="what-we-do" surface="charcoal">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
            <div>
              <Eyebrow tone="dark">One MSO · One Vendor Stack</Eyebrow>
              <h2 className="mt-3.5 max-w-[700px] font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white [text-wrap:balance]">
                Every piece of the roofing business. Run under one roof.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="/what-we-do"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/what-we-do')
                }}
                className="border-b border-white/30 pb-0.5 text-sm font-medium text-gray-200 transition-colors hover:border-white hover:text-white"
              >
                What we run ›
              </a>
              <a
                href="/arc"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/arc')
                }}
                className="border-b border-plum-light/50 pb-0.5 text-sm font-medium text-plum-light transition-colors hover:border-plum-light hover:text-white"
              >
                Tour Arc ›
              </a>
            </div>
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
