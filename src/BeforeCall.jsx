import React, { useEffect } from 'react'
import { Eyebrow, Section } from './components/ui/Primitives'
import { SiteFooter, SiteHeader } from './components/ui/SiteShell'
import { captureAttribution, initAnalytics, trackEvent } from './roofers/tracking.js'

const PRECALL_LOOM_URL =
  import.meta.env.VITE_PRECALL_LOOM_URL || 'https://www.loom.com/share/e0f206d73084443cb645fb6cd66fb463'

function loomEmbed(url) {
  const embed = url.replace('loom.com/share/', 'loom.com/embed/')
  return `${embed}${embed.includes('?') ? '&' : '?'}autoplay=1&muted=1`
}

const STEPS = [
  {
    title: 'Accept the calendar invite',
    text: 'It just landed in your email. Accepting it holds your time.',
  },
  {
    title: 'Reply WATCHED to our text',
    text: "Once you've seen the video, reply WATCHED to the text we sent you so we know you're ready.",
  },
]

const ON_THE_CALL = [
  'A deep dive on your company and where your best jobs come from today.',
  "An audit of your online presence and how you're bringing in revenue right now.",
  'Your goals: the jobs you want more of and the areas you want to cover.',
  'A plan built for your company, based on those goals and where you want to take it.',
  "Whether you qualify. If you do, we'll show you how we'd partner. If not, we'll tell you straight.",
]

const BRING = [
  'Roughly how many jobs you sign in a month',
  'Your close rate: how many of your quotes turn into signed jobs',
  "What you spend on marketing now, and what's working",
  'The service area you want to grow in',
  'Anyone who makes the decisions with you',
]

const PHASES = [
  {
    name: 'We learn your company',
    text: "We keep what's working, cut what's costing you money, and build the plan around the jobs and area you want.",
  },
  {
    name: 'We install the system',
    text: 'Homeowners already looking for roof help find you, and every one is pre-qualified before they book.',
  },
  {
    name: 'It gets better every month',
    text: 'Every week you see which appointments turned into signed jobs. The system learns from that and keeps improving.',
  },
]

export default function BeforeCall() {
  useEffect(() => {
    document.title = 'Before Your Call | Reboot Partners'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    captureAttribution()
    initAnalytics()
    trackEvent('precall_page_view')
  }, [])

  return (
    <div className="min-h-screen bg-[#F4F4F2] font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        {/* Lively Light-First Hero with Framed Video Card */}
        <section className="border-b border-hairline bg-[#F4F4F2] py-14 md:py-20">
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 md:px-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">You&apos;re Booked</Eyebrow>
              <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
                Watch this before your call.
              </h1>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">
                A short walkthrough of how we work, so we can spend the call on your company instead of explaining ours.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[10px] border border-hairline bg-white p-2 shadow-card">
                <div className="aspect-video overflow-hidden rounded-[6px] bg-charcoal-950">
                  {PRECALL_LOOM_URL ? (
                    <iframe
                      src={loomEmbed(PRECALL_LOOM_URL)}
                      title="Before your call"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-6 text-center text-base text-gray-300">
                      Your walkthrough video is on its way.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Two Action Cards Stack */}
        <Section surface="white">
          <Eyebrow tone="light">Two Quick Things</Eyebrow>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {STEPS.map((s) => (
              <div key={s.title} className="rounded-[10px] border border-hairline border-t-2 border-t-plum bg-[#F8F8F7] p-7">
                <h2 className="font-serif text-2xl font-normal text-ink">{s.title}</h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* High-Contrast Split Cards: White vs. Charcoal */}
        <section className="border-b border-hairline bg-[#F4F4F2] py-16 md:py-20">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-5 md:grid-cols-2 md:px-10">
            <div className="rounded-[10px] border border-hairline bg-white p-8 md:p-10">
              <Eyebrow tone="light">Agenda</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl font-normal text-ink md:text-3xl">
                What we&apos;ll cover
              </h2>
              <ul className="mt-6 space-y-3.5 text-[15px] leading-relaxed text-ink-muted">
                {ON_THE_CALL.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brass" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] border border-charcoal-950 bg-charcoal-950 p-8 text-gray-100 md:p-10">
              <Eyebrow tone="dark">Prep Checklist</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl font-normal text-white md:text-3xl">
                Have these handy
              </h2>
              <ul className="mt-6 space-y-3.5 text-[15px] leading-relaxed text-gray-300">
                {BRING.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brass-light" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3-Card Horizontal Stack */}
        <Section surface="white" className="border-b-0">
          <Eyebrow tone="light">How We Work</Eyebrow>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PHASES.map((p) => (
              <div key={p.name} className="rounded-[10px] border border-hairline bg-[#F8F8F7] p-7">
                <h3 className="font-serif text-xl font-normal text-ink">{p.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 border-t border-hairline pt-6 text-sm text-ink-subtle">
            Need to reschedule? Use the link in your calendar invite.
          </p>
        </Section>
      </main>
      <SiteFooter />
    </div>
  )
}
