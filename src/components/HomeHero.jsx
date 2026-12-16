import React, { useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

/**
 * Full-bleed Anduril-style HomeHero powered by real HD looping engineering video,
 * crisp industrial HUD telemetry, subtle playback toggle, and editorial display typography.
 */
export function HomeHero({ onScrollNext }) {
  const { eyebrow, headline, video, poster, telemetry } = siteConfig.hero;
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <section id="hero" className="relative w-full bg-[#010101] pt-[4.6rem] pb-3">
      <div className="px-0 md:px-8 w-full">
        <div className="relative w-full h-[88vh] md:h-[90vh] rounded-[2px] overflow-hidden bg-[#060809] border border-white/10">
          {/* Real Full-Bleed Looping Engineering Video */}
          <video
            ref={videoRef}
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover contrast-[1.08] saturate-[0.78] brightness-[0.78]"
          />

          {/* Moody dark editorial multiply scrim for sharp white headline legibility */}
          <div className="media-scrim pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010101]/90 via-transparent to-[#010101]/45" />

          {/* Subtle tactical corner framing brackets */}
          <div className="pointer-events-none absolute top-5 left-5 w-4 h-4 border-t border-l border-white/40" />
          <div className="pointer-events-none absolute top-5 right-5 w-4 h-4 border-t border-r border-white/40" />
          <div className="pointer-events-none absolute bottom-5 left-5 w-4 h-4 border-b border-l border-white/40" />
          <div className="pointer-events-none absolute bottom-5 right-5 w-4 h-4 border-b border-r border-white/40" />

          {/* Top Telemetry Strip */}
          <div className="absolute top-6 left-7 right-7 z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#dff140] animate-pulse-dot" />
              <span className="type-micro text-white/85">{telemetry.system}</span>
              <span className="hidden sm:inline type-micro text-white/40">//</span>
              <span className="hidden sm:inline type-micro text-[#dff140]">{telemetry.status}</span>
            </div>

            <div className="flex items-center gap-5">
              <span className="hidden lg:inline type-micro text-white/65">{telemetry.tracks}</span>
              <span className="hidden md:inline type-micro text-white/65">{telemetry.latency}</span>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={paused ? 'Play hero reel' : 'Pause hero reel'}
                className="type-micro inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/55 backdrop-blur-sm border border-white/25 text-white/85 hover:border-[#dff140] hover:text-[#dff140] transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                {paused ? 'PLAY' : 'LIVE REEL'}
              </button>
            </div>
          </div>

          {/* Bottom Content Row — Matches .HomeHero .content */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 md:px-9 pb-8 md:pb-11 flex items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5 max-w-full md:max-w-[66%]">
              <h1 className="type-label text-white/70 m-0">{eyebrow}</h1>
              <h2 className="type-display-md text-[2rem] sm:text-[2.35rem] md:text-[2.7rem] text-white m-0 font-normal">
                {headline}
              </h2>
            </div>

            <button
              type="button"
              onClick={onScrollNext}
              aria-label="Scroll to Flagship Facility"
              className="group hidden md:flex flex-col items-center justify-center w-11 h-11 rounded-full border border-white/35 text-white hover:bg-[#dff140] hover:border-[#dff140] hover:text-[#010101] transition-all duration-300 cursor-pointer shrink-0 bg-black/30 backdrop-blur-sm"
            >
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
