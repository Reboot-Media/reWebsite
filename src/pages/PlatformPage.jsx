import React from 'react'
import { ALL_IN_ONE_FEATURES } from '../data/rebootContent'
import ArcShowcase from '../components/home/ArcShowcase'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <Section surface="navy" className="py-16 md:py-24">
          <Eyebrow tone="dark">01 / All-In-One Roofing Platform</Eyebrow>
          <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
            Win more jobs. Cut the office chaos. Keep more of every roof.
          </h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
            Instead of paying for separate lead vendors, CRMs, photo apps, and spreadsheets, Reboot brings everything into one system run by one team.
          </p>
        </Section>

        <Section surface="white">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_IN_ONE_FEATURES.map((feat) => (
              <div key={feat.num} className="rounded-md border border-hairline bg-alabaster p-7">
                <div className="font-mono text-[11px] tracking-[0.12em] text-brass">{feat.num}</div>
                <h2 className="mt-2 font-serif text-2xl font-normal text-ink">{feat.title}</h2>
                <div className="mt-1 font-mono text-[11px] text-ink-subtle">{feat.replaces}</div>
                <ul className="mt-4 space-y-2 text-sm text-ink-muted">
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

        <Section id="see-it-live" surface="navy">
          <Eyebrow tone="dark">02 / See It Live</Eyebrow>
          <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal text-white">
            From first homeowner call to finished job margin.
          </h2>
          <ArcShowcase />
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
