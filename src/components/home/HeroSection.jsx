import React, { useRef, useState } from 'react'
import { SITE_CONFIG } from '../../config/site'

/**
 * Ultra-minimal 100svh centered B-roll hero.
 * Zero hero buttons, zero bottom strip above the fold — pure motion + single-line statement.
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
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-charcoal-950 text-gray-50">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={SITE_CONFIG.heroPoster}
        >
          <source src={SITE_CONFIG.heroVideo} type="video/mp4" />
        </video>
      </div>

      {/* Deeper cinema vignette scrim so display type commands both B-roll and bright Arc UI cuts */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 50%, rgba(14,14,13,0.68) 0%, rgba(14,14,13,0.36) 65%, rgba(14,14,13,0.58) 100%), linear-gradient(180deg, rgba(14,14,13,0.62) 0%, rgba(14,14,13,0.34) 48%, rgba(14,14,13,0.88) 100%)',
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
            <circle cx="2" cy="2" r="1.15" fill="rgba(255,255,255,0.22)" />
          </pattern>
        </defs>

        <polygon
          points="180,520 420,310 610,310 730,220 1120,220 1340,420 1240,420 1240,520 880,520 790,450 640,450 560,520"
          fill="url(#roof-dots)"
          opacity="0.7"
        />
        <path d="M420 310 L730 220 L1120 220 L1340 420" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />
        <line x1="730" y1="220" x2="730" y2="450" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="1120" y1="220" x2="1240" y2="420" stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" />
        <path d="M560 520 L740 330 L920 520" stroke="rgba(255,255,255,0.24)" strokeWidth="1.25" />
        <path d="M610 310 L740 450 L880 310" stroke="rgba(184,156,207,0.42)" strokeWidth="1.25" />
        <path d="M180 520 L420 310 L610 310" stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" />
        <path d="M180 520 L560 520 M880 520 L1240 520 L1240 420 L1340 420" stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" />
        <path
          d="M180 520 L420 310 L730 220 L1120 220 L1340 420 M560 520 L740 330 L920 520"
          stroke="rgba(184,156,207,0.75)"
          strokeWidth="1.5"
          className="animate-roof-trace"
        />
      </svg>

      {/* Centered monumental cinema title */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-1 flex-col items-center justify-center px-5 pt-24 text-center md:px-10">
        <h1 className="font-serif text-[clamp(2.35rem,5.1vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.028em] text-white drop-shadow-[0_10px_36px_rgba(0,0,0,0.72)] [text-wrap:balance]">
          <span className="animate-cinema-reveal inline-block" style={{ animationDelay: '80ms' }}>
            You run the roofs.
          </span>{' '}
          <span className="animate-cinema-reveal inline-block" style={{ animationDelay: '240ms' }}>
            We run the office.
          </span>
        </h1>
        <div
          className="animate-cinema-line mt-6 h-px w-12 bg-plum-light/75"
          style={{ animationDelay: '400ms' }}
          aria-hidden="true"
        />
        <p
          className="animate-cinema-reveal mt-4 max-w-[54ch] text-sm leading-relaxed tracking-[0.02em] text-gray-200/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] md:text-[15.5px]"
          style={{ animationDelay: '480ms' }}
        >
          Consistent retail and insurance jobs, full back-office operations, and the entire vendor stack—under one partner.
        </p>
        <a
          href="#inquiry"
          className="animate-cinema-reveal mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-plum-light transition-colors hover:text-white"
          style={{ animationDelay: '580ms' }}
        >
          One roofer per service area · Check if your area is open →
        </a>
      </div>

      {/* Centered scroll-down cue + bottom-right Pause/Play */}
      <a
        href="#marquee"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 bg-charcoal-950/60 text-xs text-white transition-colors hover:border-white"
      >
        ↓
      </a>
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={paused ? 'Play background video' : 'Pause background video'}
        className="absolute bottom-6 right-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-charcoal-950/60 font-mono text-[10px] text-white transition-colors hover:border-white md:right-10"
      >
        {paused ? '▶' : '||'}
      </button>
    </section>
  )
}
