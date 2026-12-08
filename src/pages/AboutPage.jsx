import React from 'react'
import { SITE_CONFIG } from '../config/site'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <Section surface="navy" className="py-16 md:py-24">
          <Eyebrow tone="dark">01 / About Reboot Partners</Eyebrow>
          <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
            Built by people who know both systems and roofing.
          </h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
            We started by fixing broken lead tracking for local roofers and saw the same problem in almost every shop: getting leads doesn&apos;t help when the office is buried.
          </p>
        </Section>

        <Section surface="white">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="border-t border-ink pt-5">
              <Eyebrow tone="light">Speed</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl font-normal text-ink">Fast Follow-Up</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every homeowner hears back right away so good leads don&apos;t go cold or call your competitor.
              </p>
            </div>
            <div className="border-t border-ink pt-5">
              <Eyebrow tone="light">Honesty</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl font-normal text-ink">No Empty Promises</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We only put live, working tools in front of you—never hype, buzzwords, or guesswork.
              </p>
            </div>
            <div className="border-t border-ink pt-5">
              <Eyebrow tone="light">One Team</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl font-normal text-ink">Not Five Vendors</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                One partner handling your leads, follow-up, and office systems together under one roof.
              </p>
            </div>
          </div>
        </Section>

        <Section surface="alabaster">
          <div className="max-w-[68ch]">
            <Eyebrow tone="light">Austin, Texas</Eyebrow>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              From Austin, Texas, {SITE_CONFIG.brandName} (DBA of {SITE_CONFIG.legalEntity}) runs the behind-the-scenes work so roofing owners can focus on their crews, their customers, and building a company that lasts.
            </p>
          </div>
        </Section>

        <Section surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Start a Conversation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-3xl font-normal text-ink">
                Let&apos;s talk about your roofing business.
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
