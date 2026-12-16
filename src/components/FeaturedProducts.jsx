import React from 'react';
import { ArrowUpRight, Box } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

/**
 * Exact Anduril 12-column asymmetric FeaturedProducts bento grid
 * featuring real high-res engineering photography and ambient HD videos.
 * Clicking any card launches the interactive Three.js 3D Engineering CAD Inspector.
 */
export function FeaturedProducts({ onSelectProduct }) {
  return (
    <section id="products" className="w-full bg-[#010101] pt-3 pb-16">
      <div className="anduril-grid auto-rows-[320px] md:auto-rows-[370px] lg:auto-rows-[420px]">
        {siteConfig.products.map((product) => {
          const spanClass =
            product.layout === 'wide'
              ? 'col-span-12 md:col-span-8'
              : product.layout === 'tall'
              ? 'col-span-12 md:col-span-4 md:row-span-2'
              : 'col-span-12 md:col-span-4';

          return (
            <article
              key={product.id}
              onClick={() => onSelectProduct(product)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProduct(product);
                }
              }}
              className={`group relative ${spanClass} rounded-[2px] overflow-hidden cursor-pointer border border-white/10 hover:border-white/35 transition-colors bg-[#070808]`}
            >
              <MediaFrame
                image={product.image}
                video={product.video}
                alt={product.title}
                grade="industrial"
              />

              {/* Dark multiply scrim */}
              <div className="media-scrim absolute inset-0 z-[1]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30 z-[1]" />

              {/* Top row: Category micro-label + 3D CAD Inspect pill */}
              <div className="absolute top-4 left-5 right-5 z-[2] flex items-center justify-between">
                <span className="type-micro text-white/80 bg-black/45 backdrop-blur-sm px-2 py-0.5 group-hover:text-[#dff140] transition-colors">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1.5 type-micro text-white/90 bg-black/65 backdrop-blur-sm border border-white/20 px-2.5 py-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Box className="w-3 h-3 text-[#dff140]" />
                  3D CAD
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-6 left-5 right-5 z-[2] flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[1.5rem] md:text-[1.65rem] font-bold tracking-[-0.025em] text-white m-0 group-hover:text-[#dff140] transition-colors duration-250">
                    {product.title}
                  </h3>
                  <p className="text-[0.95rem] text-white/80 m-0 mt-1 max-h-0 opacity-0 group-hover:max-h-14 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                    {product.description}
                  </p>
                  <p className="md:hidden text-[0.92rem] text-white/80 m-0 mt-1">
                    {product.description}
                  </p>
                </div>

                <span className="w-8 h-8 rounded-full border border-white/40 bg-black/35 backdrop-blur-sm flex items-center justify-center text-white shrink-0 group-hover:bg-[#dff140] group-hover:border-[#dff140] group-hover:text-[#010101] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
