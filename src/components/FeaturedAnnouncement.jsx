import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

/**
 * Exact Anduril FeaturedAnnouncementSlice powered by real HD looping factory video.
 */
export function FeaturedAnnouncement({ onNavigate }) {
  const { tag, title, description, video, image, cta, href } = siteConfig.announcement;

  return (
    <section id="announcement" className="w-full bg-[#010101] pt-3 pb-2">
      <div className="mx-5 md:mx-8">
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(href);
          }}
          className="group relative block w-full aspect-[16/10] sm:aspect-[21/9] lg:aspect-[3/1] rounded-[2px] overflow-hidden border border-white/10 no-underline"
        >
          <MediaFrame video={video} image={image} alt={title} grade="industrial" />

          {/* Dark bottom gradient scrim */}
          <div className="media-scrim absolute inset-0 z-[1]" />

          {/* Top corner badges */}
          <div className="absolute top-5 left-5 right-5 z-[2] flex items-center justify-between">
            <span className="type-micro text-[#dff140] bg-black/60 backdrop-blur-sm px-2.5 py-1 border border-[#dff140]/35">
              {tag}
            </span>
            <span className="w-9 h-9 rounded-full border border-white/40 bg-black/35 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#dff140] group-hover:border-[#dff140] group-hover:text-[#010101] transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          {/* Bottom title + description */}
          <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 z-[2] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-[1.75rem] md:text-[2.15rem] font-bold tracking-[-0.03em] text-white m-0 group-hover:text-[#dff140] transition-colors duration-300">
                {title}
              </h3>
              <p className="text-[0.98rem] md:text-[1.08rem] text-white/85 max-w-2xl m-0 mt-1.5">
                {description}
              </p>
            </div>
            <span className="link-underline type-label text-white shrink-0">
              <span className="link-text">{cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#dff140]" />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
