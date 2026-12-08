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

        {/* Deeper luxury dark scrim so footage & roof wireframe pop cleanly */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,14,13,0.48) 0%, rgba(14,14,13,0.38) 45%, rgba(14,14,13,0.90) 100%)',
          }}
        />

        {/* Full architectural residential roof dot-matrix + wireframe overlay */}
        <svg
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="roof-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.15" fill="rgba(255,255,255,0.26)" />
            </pattern>
            <linearGradient id="roof-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="white" stopOpacity="0.18" />
              <stop offset="45%" stopColor="white" stopOpacity="0.65" />
              <stop offset="100%" stopColor="white" stopOpacity="1" />
            </linearGradient>
            <mask id="roof-mask">
              <rect width="1440" height="820" fill="url(#roof-fade)" />
            </mask>
          </defs>

          <g mask="url(#roof-mask)">
            {/* Full roof plane silhouette filled with dot-matrix */}
            <polygon
              points="180,520 420,310 610,310 730,220 1120,220 1340,420 1240,420 1240,520 880,520 790,450 640,450 560,520"
              fill="url(#roof-dots)"
            />

            {/* Main upper ridge & hip/gable planes */}
            <path d="M420 310 L730 220 L1120 220 L1340 420" stroke="rgba(255,255,255,0.26)" strokeWidth="1.25" />
            <line x1="730" y1="220" x2="730" y2="450" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 6" />
            <line x1="1120" y1="220" x2="1240" y2="420" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />

            {/* Front cross-gable + twin valleys + porch slope */}
            <path d="M560 520 L740 330 L920 520" stroke="rgba(255,255,255,0.28)" strokeWidth="1.25" />
            <path d="M610 310 L740 450 L880 310" stroke="rgba(184,156,207,0.45)" strokeWidth="1.25" />
            <path d="M180 520 L420 310 L610 310" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />
            <path d="M180 520 L560 520 M880 520 L1240 520 L1240 420 L1340 420" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />

            {/* Lower porch fascia & rafter pitch lines */}
            <line x1="360" y1="450" x2="1240" y2="450" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="920" y1="220" x2="920" y2="450" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 6" />

            {/* Animated plum trace gliding across the full roofline */}
            <path
              d="M180 520 L420 310 L730 220 L1120 220 L1340 420 M560 520 L740 330 L920 520"
              stroke="rgba(184,156,207,0.82)"
              strokeWidth="1.5"
              className="animate-roof-trace"
            />
          </g>
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pb-14 pt-40 md:px-10 md:pb-16 md:pt-32">
          <h1 className="max-w-[760px] font-serif text-[clamp(2.5rem,4.8vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.02em] text-white [text-wrap:balance]">
            You run the roofs.
            <br />
            We run the office.
          </h1>
          <p className="mt-4 max-w-[44ch] text-[16.5px] leading-relaxed text-gray-200 [text-wrap:pretty]">
            Growth and back-office partner for residential roofing companies.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-7">
            <Button as="a" href="#inquiry" variant="white">
              Book a Consultation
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

          {/* 32x32 soft Pause/Play control */}
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={paused ? 'Play background video' : 'Pause background video'}
            className="absolute bottom-6 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-charcoal-950/60 font-mono text-[10px] text-white transition-colors hover:border-white md:right-10"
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
