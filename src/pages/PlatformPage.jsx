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
    desc: 'Paid ads and local search book exclusive homeowner inspections straight onto your calendar.',
  },
  {
    step: '02 · Inbox',
    title: 'Instant Follow-Up',
    desc: 'Every call and form inquiry gets texted back immediately with a live booking link.',
  },
  {
    step: '03 · Scope',
    title: 'Inspections & Xactimate',
    desc: 'You inspect the roof and close; we prepare clean Xactimate scopes and carrier submittals.',
  },
  {
    step: '04 · Dispatch',
    title: 'Materials & Rain-Guard',
    desc: 'Supplier POs, permits, roll-offs, and weather-guarded crew scheduling stay synced in Arc.',
  },
  {
    step: '05 · Margin',
    title: 'Paid & Accounted',
    desc: 'Payments, consumer financing, bookkeeping, and bid-vs-actual profit closed out per roof.',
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

        {/* Roofr-style tabbed floating product tour */}
        <Section id="see-it-live" surface="white">
          <div className="text-center">
            <Eyebrow tone="light">Inside Arc</Eyebrow>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-normal text-ink">
              Tools built to win, run, and protect every roof.
            </h2>
          </div>
          <ArcShowcase />
        </Section>

        {/* Dark "Arc on Mobile — Coming Soon" band inspired by Roofr's "Make your truck the office" */}
        <Section id="mobile" surface="charcoal">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[300px] overflow-hidden rounded-[34px] border-[6px] border-charcoal-800 bg-white p-4 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-charcoal-950" aria-hidden="true" />
                <div className="flex items-center justify-between border-b border-hairline pb-2.5">
                  <span className="font-sans text-sm font-semibold text-ink">Arc Mobile</span>
                  <span className="rounded-full bg-plum-tint px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plum">
                    Coming Soon
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="rounded-[10px] border border-hairline bg-[#F8F8F7] p-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-ink-subtle">
                      <span>ARC-101 · HAIL</span>
                      <span className="text-emerald-700">35.0% margin</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-ink">Rachel Alvarez</div>
                    <div className="text-xs text-ink-muted">1409 Post Rd · 32.0 sq · 7/12</div>
                  </div>
                  <div className="rounded-[10px] border border-hairline bg-[#F8F8F7] p-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-ink-subtle">
                      <span>PAXTON ALERT</span>
                      <span className="text-amber-700">70% Rain Risk</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-ink">Brooks Residence</div>
                    <div className="text-xs text-ink-muted">Reyes Crew · Shift to Thu 7:00 AM</div>
                  </div>
                  <div className="rounded-[10px] border border-plum/30 bg-plum-tint p-3">
                    <div className="text-xs font-semibold text-ink">Instant Homeowner SMS</div>
                    <div className="mt-0.5 text-[11.5px] text-ink-muted">
                      Confirmed Thursday 10:00 AM inspection on your estimator calendar.
                    </div>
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
