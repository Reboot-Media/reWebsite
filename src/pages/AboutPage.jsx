import React from 'react'
import { SITE_CONFIG } from '../config/site'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

const FIRM_FACTS = [
  { label: 'HEADQUARTERS', value: 'Austin, Texas' },
  { label: 'TERRITORY MODEL', value: 'One Roofer Per Service Area' },
  { label: 'ARC ONBOARDING', value: 'Live Within 2 Business Days' },
  { label: 'OPERATING SCOPE', value: 'Full Marketing + Back-Office Vendor Stack' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-white/10 bg-charcoal-950 py-20 text-gray-50 md:py-28">
          <img
            src="/media/hero-about.jpg"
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
            <Eyebrow tone="dark">About Reboot Partners</Eyebrow>
            <h1 className="mt-4 max-w-[820px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
              A full-service Roofer MSO—not another software login.
            </h1>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
              We started by fixing broken lead tracking for local roofers and saw the same bottleneck in every shop: more leads don&apos;t scale when the owner is buried running 10 vendors and the back office.
            </p>
          </div>
        </section>

        {/* Clean PE/VC ruled-line firm overview + Austin operator note */}
        <Section surface="white">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="rounded-[10px] border border-hairline bg-[#F8F8F7] p-7 lg:col-span-5">
              <Eyebrow tone="light">Firm Overview</Eyebrow>
              <div className="mt-5 divide-y divide-hairline">
                {FIRM_FACTS.map((fact) => (
                  <div key={fact.label} className="py-4 first:pt-0 last:pb-0">
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                      {fact.label}
                    </div>
                    <div className="mt-1 font-serif text-xl text-ink">{fact.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              <div className="border-b border-brass pb-3 font-serif text-2xl text-ink">
                We bring consistent jobs and run your entire vendor stack—so you only run the roofs.
              </div>
              <p className="text-[15.5px] leading-relaxed text-ink-muted">
                From {SITE_CONFIG.city}, {SITE_CONFIG.brandName} (DBA of {SITE_CONFIG.legalEntity}) operates as your Managed Services Organization (MSO): full marketing and local visibility, Arc CRM, Xactimate submittals, bookkeeping, materials procurement, permitting, roll-offs, and compliance—all under one roof.
              </p>
              <div className="border-l-2 border-plum pl-4">
                <p className="text-sm italic leading-relaxed text-ink">
                  &ldquo;Roofers shouldn&apos;t spend nights chasing spreadsheets, permits, or five disconnected vendors. You inspect roofs, close homeowners, and supervise crews—we run the rest.&rdquo;
                </p>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                  Kendall Reid · Founder &amp; CEO
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section surface="charcoal">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="border-t border-white/20 pt-5">
              <Eyebrow tone="dark">Speed</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl font-normal text-white">Fast Follow-Up</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Every homeowner hears back right away so good leads don&apos;t go cold or call your competitor.
              </p>
            </div>
            <div className="border-t border-white/20 pt-5">
              <Eyebrow tone="dark">Honesty</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl font-normal text-white">No Empty Promises</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                We only put live, working tools in front of you—never hype, buzzwords, or guesswork.
              </p>
            </div>
            <div className="border-t border-white/20 pt-5">
              <Eyebrow tone="dark">One Team</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl font-normal text-white">Not Five Vendors</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                One partner handling your leads, follow-up, and office systems together under one roof.
              </p>
            </div>
          </div>
        </Section>

        <Section surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Book a Consultation</Eyebrow>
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
