import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

/**
 * Exact Anduril ArsenalSlice adapted for Heavy Engineering Facilities:
 * - Mid Gray (#8E9291) background, black typography
 * - Signature bottom-to-top #010101 curtain wipe inverting text to white on hover
 * - Real HD looping factory video + workshop photography on the right
 */
export function ArsenalSection({ onOpenDetail }) {
  const { eyebrow, heading, items } = siteConfig.arsenal;

  return (
    <section id="arsenal" className="w-full bg-[#8e9291] text-[#010101] pt-16 pb-20">
      <div className="anduril-grid items-end mb-12">
        <div className="col-span-12 md:col-span-6">
          <p className="type-micro text-[#010101]/70 mb-2">{eyebrow}</p>
          <h2 className="type-display-lg text-[2.2rem] md:text-[3rem] m-0">{heading}</h2>
        </div>
        <div className="col-span-12 md:col-span-6 md:text-right">
          <p className="type-micro text-[#010101]/70 m-0">
            600,000 SQ FT INTEGRATED ENGINEERING CAMPUS // ISO 9001 &amp; ASME
          </p>
        </div>
      </div>

      <div className="flex flex-col">
        {items.map((item) => (
          <div
            key={item.title}
            onClick={() => onOpenDetail(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenDetail(item);
              }
            }}
            className="arsenal-row group cursor-pointer border-t border-[#010101]/30 last:border-b"
          >
            <div className="arsenal-curtain" />

            <div className="relative z-10 anduril-grid py-10 md:py-14 items-stretch transition-colors duration-300 group-hover:text-white">
              <div className="col-span-12 md:col-span-5 flex flex-col justify-between gap-8 pr-4">
                <div>
                  <span className="type-micro opacity-65 block mb-3">{item.index}</span>
                  <h3 className="text-[2.4rem] md:text-[3.3rem] font-bold tracking-[-0.045em] leading-[1.04] m-0">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="type-label opacity-80 m-0 max-w-sm">{item.subtitle}</p>
                  <p className="text-[0.92rem] opacity-75 leading-relaxed m-0 max-w-md">
                    {item.description}
                  </p>
                  <span className="link-underline type-label mt-2 w-fit group-hover:text-[#dff140]">
                    <span className="link-text">{item.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <div className="col-span-12 md:col-span-7 flex items-center">
                <div className="w-full h-[220px] md:h-[280px] rounded-[2px] overflow-hidden border border-[#010101]/25 group-hover:border-white/25 transition-colors">
                  <MediaFrame
                    image={item.image}
                    video={item.video}
                    alt={item.title}
                    grade="editorial"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
