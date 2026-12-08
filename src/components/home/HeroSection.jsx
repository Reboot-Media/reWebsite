import React, { useRef, useState } from 'react'
import { SITE_CONFIG } from '../../config/site'
import { HERO_OUTCOMES } from '../../data/rebootContent'
import { navigate } from '../../navigate'
import { Button, Eyebrow } from '../ui/Primitives'

/**
 * Palantir-style full-bleed roofing B-roll hero with subtle roof-pitch
 * blueprint lines, lower-left headline anchor, pause control, and 4-column outcome strip.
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
    <section className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-navy-950 pt-28 text-gray-50 md:pt-36">
      {/* Full-bleed B-roll video layer (falls back cleanly to hero-roof.jpg poster) */}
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

      {/* Lighter bottom-up scrim so footage breathes */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,14,26,0.45) 0%, rgba(9,14,26,0.35) 45%, rgba(9,14,26,0.88) 100%)',
        }}
      />

      {/* Subtle Roof-Pitch Blueprint SVG Overlay */}
      <svg
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path d="M120 720 L480 340 L980 340 L1320 720" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
        <path d="M480 340 L480 120 M980 340 L980 120" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="6 6" />
        <path d="M260 580 L480 340 L720 580 L980 340 L1180 580" stroke="rgba(166,137,82,0.18)" strokeWidth="1" />
        <path d="M1040 210 L1160 210 L1160 130 Z" stroke="rgba(166,137,82,0.35)" strokeWidth="1" />
        <text x="1040" y="230" fill="rgba(166,137,82,0.55)" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="2">
          8/12 PITCH
        </text>
        <text x="488" y="328" fill="rgba(255,255,255,0.22)" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2">
          RIDGE LINE
        </text>
        <text x="728" y="570" fill="rgba(255,255,255,0.18)" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2">
          VALLEY
        </text>
      </svg>

      {/* Lower-left minimal headline & CTA */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1240px] px-5 pb-12 pt-20 md:px-10 md:pb-14">
        <Eyebrow tone="dark">Reboot Partners · Back Office for Roofing Companies</Eyebrow>
        <h1 className="mt-5 max-w-[820px] font-serif text-[clamp(2.5rem,4.8vw,4.35rem)] font-normal leading-[1.05] tracking-[-0.025em] text-white [text-wrap:balance]">
          You focus on roofing.
          <br />
          We handle everything behind the scenes.
        </h1>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-gray-300 [text-wrap:pretty]">
          More homeowners reaching out, faster follow-up, every job organized in Arc, and clear numbers on what every roof makes.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Button as="a" href="#inquiry" variant="white">
            Start a Conversation
          </Button>
          <Button
            as="a"
            href="/how-it-works"
            variant="quiet-dark"
            onClick={(e) => {
              e.preventDefault()
              navigate('/how-it-works')
            }}
          >
            See How It Works
          </Button>
        </div>

        {/* Minimal Pause/Play control bottom-right */}
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className="absolute bottom-6 right-5 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-navy-950/60 font-mono text-[10px] text-white transition-colors hover:border-white md:right-10"
        >
          {paused ? '▶' : '||'}
        </button>
      </div>

      {/* Bottom 4-column outcome strip */}
      <div className="relative z-10 border-t border-white/15 bg-navy-950/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-6 px-5 py-5 md:grid-cols-4 md:px-10">
          {HERO_OUTCOMES.map((item) => (
            <div key={item.title}>
              <strong className="block font-mono text-xs font-medium text-white">{item.title}</strong>
              <span className="mt-1 block text-xs text-gray-400">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
