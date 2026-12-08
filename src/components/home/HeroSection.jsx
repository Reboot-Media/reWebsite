import React, { useRef, useState } from 'react'
import { SITE_CONFIG } from '../../config/site'
import { PLATFORM_CAPABILITIES } from '../../data/rebootContent'
import { navigate } from '../../navigate'
import { Button } from '../ui/Primitives'

/**
 * Full-viewport (100svh) Palantir-style B-roll hero with subtle dot-matrix/roof-line
 * overlay and a flush bottom running-roll capability strip.
 */
export default function HeroSection() {
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)

  const toggleVideo = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play().catch(() => {})
      setPaused(false)
    } else {
      el.pause()
      setPaused(true)
    }
  }

  return (
    <section className="relative flex min-h-[100svh] flex-col bg-charcoal-950 text-gray-50">
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <video
            ref={videoRef}
            className="animate-kenburns h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={SITE_CONFIG.heroPoster}
          >
            <source src={SITE_CONFIG.heroVideo} type="video/mp4" />
          </video>
        </div>

        {/* Subtle bottom-up scrim so footage breathes */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,20,19,0.32) 0%, rgba(20,20,19,0.22) 45%, rgba(20,20,19,0.82) 100%)',
          }}
        />

        {/* Apparent architectural dot-matrix + animated roof-pitch blueprint lines */}
        <div
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(125deg, transparent 18%, rgba(0,0,0,0.92) 72%)',
            WebkitMaskImage: 'linear-gradient(125deg, transparent 18%, rgba(0,0,0,0.92) 72%)',
          }}
          aria-hidden="true"
        />
        <svg
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <path d="M740 460 L1020 185 L1340 460" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />
          <path d="M880 322 L1020 185 L1170 322" stroke="rgba(166,137,82,0.45)" strokeWidth="1.25" />
          <path
            d="M740 460 L1020 185 L1340 460"
            stroke="rgba(166,137,82,0.85)"
            strokeWidth="1.5"
            className="animate-roof-trace"
          />
          <line x1="1020" y1="185" x2="1020" y2="75" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 6" />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pb-14 pt-32 md:px-10 md:pb-16">
          <h1 className="max-w-[760px] font-serif text-[clamp(2.5rem,4.8vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.02em] text-white [text-wrap:balance]">
            You run the roofs.
            <br />
            We run the office.
          </h1>
          <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-gray-200 [text-wrap:pretty]">
            More homeowner inspections, instant follow-up, and clear job-by-job numbers for residential roofing companies.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-7">
            <Button as="a" href="#inquiry" variant="white">
              Start a Conversation
            </Button>
            <Button
              as="a"
              href="/platform"
              variant="quiet-dark"
              onClick={(e) => {
                e.preventDefault()
                navigate('/platform')
              }}
            >
              Explore the Platform ›
            </Button>
          </div>

          {/* 24x24 dead-sharp Pause/Play control */}
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={paused ? 'Play background video' : 'Pause background video'}
            className="absolute bottom-6 right-5 flex h-6 w-6 items-center justify-center rounded-none border border-white/30 bg-charcoal-950/60 font-mono text-[10px] text-white transition-colors hover:border-white md:right-10"
          >
            {paused ? '▶' : '||'}
          </button>
        </div>
      </div>

      {/* Flush bottom running-roll capability strip */}
      <div className="shrink-0 overflow-hidden border-b border-t border-hairline bg-white py-5 text-ink">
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
    </section>
  )
}
