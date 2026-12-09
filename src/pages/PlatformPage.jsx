import React from 'react'
import ArcShowcase from '../components/home/ArcShowcase'
import PartnerFitForm from '../components/home/PartnerFitForm'
import { navigate } from '../navigate'
import { Button, Eyebrow, Section } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

const WORKFLOW_CHAIN = [
  {
    step: '01 · Leads',
    title: 'Consistent Jobs',
    desc: 'Marketing and local search book exclusive homeowner inspections straight onto your calendar.',
  },
  {
    step: '02 · Quotes',
    title: 'Satellite & Reports',
    desc: 'Instant satellite estimates and accurate facet/pitch roof reports ready before you climb.',
  },
  {
    step: '03 · Scope',
    title: 'Proposals & Xactimate',
    desc: 'Branded Good/Better/Best proposals, financing, and clean Xactimate carrier submittals.',
  },
  {
    step: '04 · Dispatch',
    title: 'Materials & Paxton AI',
    desc: 'Supplier POs, permits, roll-offs, and Paxton Rain-Guard crew scheduling synced in Arc.',
  },
  {
    step: '05 · Margin',
    title: 'Paid & Accounted',
    desc: 'Card/ACH payments, bookkeeping, and bid-vs-actual profit closed out per roof.',
  },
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
            <Eyebrow tone="dark">The Arc Platform</Eyebrow>
            <h1 className="mt-4 max-w-[780px] font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
              Arc — where you see every job and every dollar.
            </h1>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">
              Arc is the day-to-day workspace inside Reboot&apos;s Roofer MSO—built so you can check leads, schedules, jobsite photos, and real net margin without managing the back office yourself.
            </p>
          </div>
        </section>

        {/* Condensed single-viewport Roofr-style tabbed product tour */}
        <Section id="see-it-live" surface="white" className="py-10 md:py-14">
          <div className="text-center">
            <Eyebrow tone="light">Inside Arc</Eyebrow>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,2.6vw,2.35rem)] font-normal text-ink">
              Tools built to win, run, and protect every roof.
            </h2>
          </div>
          <ArcShowcase />
        </Section>

        {/* Dark "Arc on Mobile — Coming Soon" with true full-proportion iPhone 16 Pro Titanium mockup */}
        <Section id="mobile" surface="charcoal">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="relative flex h-[552px] w-[270px] flex-col rounded-[46px] border-[3px] border-[#3E3D3B] bg-[#0B0B0D] p-[11px] shadow-[0_36px_90px_rgba(0,0,0,0.75)]">
                {/* Hardware side buttons */}
                <span className="absolute -left-[5px] top-[108px] h-8 w-[3px] rounded-l bg-[#4A4946]" aria-hidden="true" />
                <span className="absolute -left-[5px] top-[152px] h-11 w-[3px] rounded-l bg-[#4A4946]" aria-hidden="true" />
                <span className="absolute -left-[5px] top-[204px] h-11 w-[3px] rounded-l bg-[#4A4946]" aria-hidden="true" />
                <span className="absolute -right-[5px] top-[168px] h-16 w-[3px] rounded-r bg-[#4A4946]" aria-hidden="true" />

                {/* Full-height iOS screen */}
                <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[36px] bg-white text-ink">
                  {/* iOS Status Bar + Dynamic Island */}
                  <div>
                    <div className="flex items-center justify-between px-5 pt-3 pb-2">
                      <span className="font-sans text-[11px] font-semibold text-ink">9:41</span>
                      <div className="h-[18px] w-[78px] rounded-full bg-[#0B0B0D]" aria-hidden="true" />
                      <div className="flex items-center gap-1 font-mono text-[9px] font-semibold text-ink">
                        <span>5G</span>
                        <span className="inline-block h-2.5 w-4 rounded-[2px] border border-ink p-[1px]">
                          <span className="block h-full w-full bg-ink" />
                        </span>
                      </div>
                    </div>

                    {/* App Header */}
                    <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
                      <span className="font-sans text-sm font-semibold text-ink">Arc Mobile</span>
                      <span className="rounded-full bg-plum-tint px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-plum">
                        Coming Soon
                      </span>
                    </div>

                    {/* Active Field Cards */}
                    <div className="space-y-2.5 p-3.5">
                      <div className="rounded-[10px] border border-hairline bg-[#F8F8F7] p-3">
                        <div className="flex items-center justify-between font-mono text-[10px] text-ink-subtle">
                          <span>ARC-101 · HAIL</span>
                          <span className="font-semibold text-emerald-700">35.0% margin</span>
                        </div>
                        <div className="mt-1 text-[13px] font-semibold text-ink">Rachel Alvarez</div>
                        <div className="text-[11px] text-ink-muted">1409 Post Rd · 32.0 sq · 7/12</div>
                      </div>

                      <div className="rounded-[10px] border border-hairline bg-[#F8F8F7] p-3">
                        <div className="flex items-center justify-between font-mono text-[10px] text-ink-subtle">
                          <span>PAXTON RAIN-GUARD</span>
                          <span className="font-semibold text-amber-700">70% Rain</span>
                        </div>
                        <div className="mt-1 text-[13px] font-semibold text-ink">Brooks Residence</div>
                        <div className="text-[11px] text-ink-muted">Reyes Crew · Shift to Thu 7:00 AM</div>
                      </div>

                      <div className="rounded-[10px] border border-plum/35 bg-plum-tint p-3">
                        <div className="text-[11.5px] font-semibold text-ink">Instant Homeowner SMS</div>
                        <div className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                          Confirmed Thu 10:00 AM inspection on your estimator calendar.
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-0.5">
                        <div className="rounded-[8px] border border-hairline bg-white py-2 text-center font-mono text-[10px] font-medium text-ink">
                          + Photo Note
                        </div>
                        <div className="rounded-[8px] bg-charcoal-950 py-2 text-center font-mono text-[10px] font-medium text-white">
                          Send Proposal
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Tab Bar + iOS Home Indicator */}
                  <div className="border-t border-hairline bg-[#F8F8F7] px-3 pt-2 pb-2">
                    <div className="grid grid-cols-4 text-center font-mono text-[9.5px] text-ink-subtle">
                      <span className="font-semibold text-plum">Pipeline</span>
                      <span>Inbox</span>
                      <span>Calendar</span>
                      <span>Money</span>
                    </div>
                    <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-charcoal-950/25" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Eyebrow tone="dark">Arc on Mobile · Coming Soon</Eyebrow>
              <h2 className="mt-3.5 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] text-white">
                Make your truck the office.
              </h2>
              <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-gray-300">
                Arc works wherever your team works—in a driveway, on a roof, or between supply drops. Our dedicated iOS and Android field app is rolling out next so reps and crews can run everything from their phone.
              </p>
              <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-[14.5px] text-gray-200">
                <li className="flex gap-2.5">
                  <span className="text-plum-light" aria-hidden="true">—</span>
                  <span>Check roof specs, adjuster notes, and jobsite photos before stepping out of the truck</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-plum-light" aria-hidden="true">—</span>
                  <span>Present retail quotes and homeowner financing options before leaving the driveway</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-plum-light" aria-hidden="true">—</span>
                  <span>Get real-time Paxton Rain-Guard alerts and crew schedule updates on the go</span>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button type="button" variant="white" onClick={() => navigate('/#inquiry')}>
                  Book a Consultation
                </Button>
                <a
                  href="/what-we-do"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate('/what-we-do')
                  }}
                  className="text-sm font-medium text-gray-200 transition-colors hover:text-white"
                >
                  See the full MSO stack ›
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* 5-step horizontal flow inspired by Roofr's "Win. Run. Close." */}
        <Section id="workflow" surface="white">
          <div className="text-center">
            <Eyebrow tone="light">End-to-End Flow</Eyebrow>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal text-ink">
              Win. Run. Close.
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[15px] text-ink-muted">
              One connected system from the first homeowner search to final job-cost reconciliation.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {WORKFLOW_CHAIN.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-[10px] border border-hairline bg-[#F8F8F7] p-5"
              >
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-plum">
                    {item.step}
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-normal text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="margin" surface="white" className="border-b-0">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Book a Consultation</Eyebrow>
              <h2 className="mt-3.5 font-serif text-3xl font-normal text-ink">
                See how Arc and our MSO team fit your shop.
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
