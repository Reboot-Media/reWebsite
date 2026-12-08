import React, { useRef, useState } from 'react'
import { SITE_CONFIG } from '../../config/site'
import { navigate } from '../../navigate'
import { Button } from '../ui/Primitives'

/**
 * Unobstructed Palantir-style full-bleed roofing B-roll hero.
 * Zero floating cards, zero blueprint clutter, zero bottom frosted bar.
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
    <section className="relative flex min-h-[86vh] flex-col justify-end overflow-hidden bg-charcoal-950 text-gray-50">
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

      {/* Subtle architectural dot-matrix + geometric roof-pitch hairlines (zero text clutter) */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(135deg, transparent 20%, rgba(0,0,0,0.85) 80%)',
          WebkitMaskImage: 'linear-gradient(135deg, transparent 20%, rgba(0,0,0,0.85) 80%)',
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
        <path d="M760 440 L1020 190 L1320 440" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
        <path d="M900 305 L1020 190 L1150 305" stroke="rgba(166,137,82,0.22)" strokeWidth="1" />
        <line x1="1020" y1="190" x2="1020" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 6" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pb-16 pt-36 md:px-10 md:pb-20">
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
    </section>
  )
}
