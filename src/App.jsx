import React, { useEffect } from 'react'
import { ALL_IN_ONE_FEATURES, HOMEPAGE_FAQS } from './data/rebootContent'
import { navigate } from './navigate'
import { captureAttribution } from './roofers/tracking'
import ArcShowcase from './components/home/ArcShowcase'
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

        {/* Compact All-In-One Roofing Platform */}
        <Section id="what-we-do" surface="white">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow tone="light">All-In-One Roofing Platform</Eyebrow>
              <h2 className="mt-3.5 max-w-[700px] font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]">
                Everything you pay five tools for. In one system.
              </h2>
            </div>
            <a
              href="/platform"
              onClick={(e) => {
                e.preventDefault()
                navigate('/platform')
              }}
              className="border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
            >
              Explore full platform →
            </a>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ALL_IN_ONE_FEATURES.map((feat) => (
              <div key={feat.num} className="rounded-md border border-hairline bg-alabaster p-6">
                <div className="font-mono text-[11px] tracking-[0.12em] text-brass">{feat.num}</div>
                <h3 className="mt-1.5 font-serif text-xl font-normal text-ink">{feat.title}</h3>
                <div className="mt-1 font-mono text-[11px] text-ink-subtle">{feat.replaces}</div>
                <ul className="mt-4 space-y-1.5 text-[13.5px] text-ink-muted">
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

        {/* Interactive Arc Showcase */}
        <Section id="platform" surface="navy">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow tone="dark">See It Live · From First Call to Finished Job</Eyebrow>
              <h2 className="mt-3.5 max-w-[720px] font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white [text-wrap:balance]">
                See how a homeowner inquiry becomes a profitable job.
              </h2>
            </div>
            <a
              href="/how-it-works"
              onClick={(e) => {
                e.preventDefault()
                navigate('/how-it-works')
              }}
              className="border-b border-white/25 pb-0.5 text-sm font-medium text-gray-200 transition-colors hover:border-white hover:text-white"
            >
              See a roofer&apos;s real day →
            </a>
          </div>
          <ArcShowcase />
        </Section>

        {/* Inline Partner Fit Inquiry */}
        <Section id="inquiry" surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Start a Conversation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                Let&apos;s talk about your roofing business.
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
