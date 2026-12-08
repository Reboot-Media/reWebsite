import React, { useState } from 'react'
import { SITE_CONFIG } from '../../config/site'

const VSL_LOOM_URL =
  import.meta.env.VITE_VSL_LOOM_URL ||
  import.meta.env.VITE_PRECALL_LOOM_URL ||
  'https://www.loom.com/share/e0f206d73084443cb645fb6cd66fb463'

function toLoomEmbed(url) {
  const embed = url.replace('loom.com/share/', 'loom.com/embed/')
  return `${embed}${embed.includes('?') ? '&' : '?'}autoplay=1`
}

/**
 * Below-the-fold Palantir-inspired monumental VSL section (#vsl).
 * Dark-to-light tonal snap with a fast poster+badge facade that swaps to Loom on click.
 */
export default function VslSection() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="vsl" className="border-b border-hairline bg-[#F4F4F2] py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="relative aspect-video overflow-hidden rounded-[10px] border border-hairline bg-charcoal-950 shadow-card">
          {playing ? (
            <iframe
              src={toLoomEmbed(VSL_LOOM_URL)}
              title="CEO Kendall Reid Letter to Shareholders Video"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play CEO Kendall Reid video briefing"
              className="group relative block h-full w-full text-left"
            >
              <img
                src={SITE_CONFIG.heroPoster}
                alt="Reboot Partners roofing operations briefing"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,20,19,0.52) 0%, rgba(20,20,19,0.35) 50%, rgba(20,20,19,0.72) 100%)',
                }}
              />

              {/* Palantir-style top-left dark slate badge */}
              <div className="absolute left-5 top-5 max-w-[540px] rounded-[6px] border border-white/15 bg-charcoal-950/85 px-5 py-4 text-white md:left-8 md:top-8">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-plum-light">
                  CEO Letter · Video Briefing
                </div>
                <h2 className="mt-1.5 font-serif text-xl font-normal leading-snug text-white md:text-2xl">
                  How Reboot runs the back office for roofing companies ↗
                </h2>
              </div>

              {/* Centered circular Play button */}
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-charcoal-950 shadow-card transition-colors group-hover:bg-plum group-hover:text-white">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
