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
            <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
              A full-service Roofer MSO—not another software login.
            </h1>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
              We started by fixing broken lead tracking for local roofers and saw the same bottleneck in every shop: more leads don&apos;t scale when the owner is buried running 10 vendors and the back office.
            </p>
          </div>
        </section>

        {/* 021-style 40/60 photo + editorial operator story */}
        <Section surface="white">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="relative min-h-[340px] overflow-hidden rounded-[10px] bg-charcoal-950 lg:col-span-5">
              <img
                src={SITE_CONFIG.heroPoster}
                alt="Residential roofing project in Texas"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 rounded-[6px] border border-white/50 bg-charcoal-950/75 px-5 py-3 text-white">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  Austin, Texas
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              <div className="border-b border-brass pb-3 font-serif text-2xl text-ink">
                We bring consistent jobs and run your entire vendor stack—so you only run the roofs.
              </div>
              <p className="text-[15.5px] leading-relaxed text-ink-muted">
                From {SITE_CONFIG.city}, {SITE_CONFIG.brandName} (DBA of {SITE_CONFIG.legalEntity}) operates as your Managed Services Organization (MSO): paid ads and local job acquisition, Arc CRM and Paxton AI, Xactimate submittals, bookkeeping, materials procurement, permitting, roll-offs, and compliance—all under one roof.
              </p>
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
