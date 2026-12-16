import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

/**
 * Exact Anduril MediaLinkSlice:
 * 50/50 split full-bleed technical paper cards with real engineering photography.
 */
export function ManifestoSection({ onOpenManifesto }) {
  return (
    <section id="manifesto" className="w-full grid grid-cols-1 md:grid-cols-2">
      {siteConfig.manifestoCards.map((card, idx) => {
        const isOlive = idx === 0;
        return (
          <article
            key={card.id}
            onClick={() => onOpenManifesto(card)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenManifesto(card);
              }
            }}
            style={{ backgroundColor: card.bgHex, color: card.textHex }}
            className="group relative min-h-[540px] md:min-h-[620px] p-7 md:p-11 flex flex-col justify-between overflow-hidden cursor-pointer border-t border-black/15"
          >
            <div className="relative z-10 flex items-start justify-between">
              <span className="type-micro opacity-80 whitespace-pre-line">{card.label}</span>
              <span
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isOlive
                    ? 'border-white/40 group-hover:bg-[#dff140] group-hover:border-[#dff140] group-hover:text-[#010101]'
                    : 'border-[#010101]/40 group-hover:bg-[#010101] group-hover:border-[#010101] group-hover:text-white'
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="relative z-10 my-8 h-56 md:h-64 w-full rounded-[2px] overflow-hidden border border-current/20">
              <MediaFrame image={card.image} alt={card.title} grade="editorial" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h3 className="text-[2.4rem] md:text-[3.2rem] font-bold tracking-[-0.045em] leading-[0.98] whitespace-pre-line m-0">
                  {card.title}
                </h3>
                <p className="text-[0.92rem] opacity-80 max-w-md mt-3 m-0 leading-relaxed">
                  {card.summary}
                </p>
              </div>

              <span className="link-underline type-label shrink-0">
                <span className="link-text">{card.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
