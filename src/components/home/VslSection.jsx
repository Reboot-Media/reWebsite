import React, { useEffect, useRef, useState } from 'react'
import { trackEvent } from '../../roofers/tracking.js'

const VSL_SRC = '/media/vsl.mp4'
const VSL_POSTER = '/media/vsl-poster.jpg'
const MILESTONES = [25, 50, 75]

/**
 * Below-the-fold self-hosted homepage VSL (#vsl).
 * Restores the original HeroVideo.jsx muted autoplay preview + click-to-watch-with-sound
 * + 25/50/75% milestone tracking inside a Palantir-framed dark-to-light tonal card.
 */
export default function VslSection({ src = VSL_SRC, poster = VSL_POSTER }) {
  const ref = useRef(null)
  const [mode, setMode] = useState('preview')
  const sent = useRef(new Set())

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  function startWatching() {
    const v = ref.current
    if (!v) return
    v.currentTime = 0
    v.muted = false
    v.loop = false
    setMode('watching')
    v.play().catch(() => {})
    trackEvent('vsl_play', { video: src })
  }

  function onTimeUpdate() {
    const v = ref.current
    if (mode !== 'watching' || !v?.duration) return
    const pct = (v.currentTime / v.duration) * 100
    for (const m of MILESTONES) {
      if (pct >= m && !sent.current.has(m)) {
        sent.current.add(m)
        trackEvent('vsl_progress', { percent: m, video: src })
      }
    }
  }

  function onEnded() {
    if (mode === 'watching') trackEvent('vsl_complete', { video: src })
  }

  return (
    <section id="vsl" className="border-b border-hairline bg-[#F4F4F2] py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="relative aspect-video overflow-hidden rounded-[10px] border border-hairline bg-charcoal-950 shadow-card">
          <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop={mode === 'preview'}
            playsInline
            preload="metadata"
            controls={mode === 'watching'}
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            onTimeUpdate={onTimeUpdate}
            onEnded={onEnded}
            className="h-full w-full object-cover"
          />

          {mode === 'preview' && (
            <button
              type="button"
              onClick={startWatching}
              aria-label="Play CEO Kendall Reid video with sound"
              className="group absolute inset-0 flex items-center justify-center bg-charcoal-950/35 text-left transition-colors hover:bg-charcoal-950/25"
            >
              {/* Palantir-style top-left dark slate badge (hidden on compact mobile so play button stays clear) */}
              <div className="absolute left-5 top-5 hidden max-w-[540px] rounded-[6px] border border-white/15 bg-charcoal-950/85 px-5 py-4 text-white sm:block md:left-8 md:top-8">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-plum-light">
                  CEO Letter · Video Briefing
                </div>
                <h2 className="mt-1.5 font-serif text-xl font-normal leading-snug text-white md:text-2xl">
                  Watch with sound: How Reboot runs the back office ↗
                </h2>
              </div>

              {/* Centered circular Play button */}
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-plum text-white shadow-card transition-transform group-hover:scale-105 group-hover:bg-plum-deep">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
