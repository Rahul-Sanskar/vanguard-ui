import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

/**
 * Exact Anduril 12-column #010101 Footer + Acid-Lime (#DFF140) ScrollToButton.
 */
export function Footer({ onNavigate }) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer id="footer" className="w-full bg-[#010101] text-white pt-16 pb-14 border-t border-white/10">
        <div className="flex flex-col gap-16 md:gap-24">
          {/* Top 12-col Grid: Brand Wordmark + 4 Link Columns */}
          <div className="anduril-grid items-start">
            <div className="col-span-12 lg:col-span-4 mb-8 lg:mb-0">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#hero');
                }}
                className="inline-flex items-center gap-3 text-white no-underline mb-4"
              >
                <span className="w-5 h-5 border border-white/80 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-[#dff140]" />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-[1.15rem] font-bold tracking-[0.22em] uppercase">
                    {siteConfig.brand.name}
                  </span>
                  <span className="text-[0.58rem] tracking-[0.26em] text-white/55 uppercase mt-0.5">
                    {siteConfig.brand.subName}
                  </span>
                </span>
              </a>
              <p className="text-white/55 text-[0.92rem] max-w-xs leading-relaxed mt-3 m-0">
                {siteConfig.brand.tagline}
              </p>
              <p className="type-micro text-white/35 mt-5 m-0">{siteConfig.brand.location}</p>
            </div>

            {siteConfig.footer.columns.map((col) => (
              <div key={col.title} className="col-span-6 sm:col-span-3 lg:col-span-2 flex flex-col gap-3">
                <p className="type-label text-white/45 m-0 mb-1">{col.title}</p>
                <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(link.href);
                        }}
                        className="group inline-flex items-center gap-2 text-[0.94rem] text-white/75 hover:text-[#dff140] no-underline transition-colors"
                      >
                        {link.badge && (
                          <span className="type-micro text-[0.65rem] px-1.5 py-0.5 border border-white/20 group-hover:border-[#dff140]">
                            {link.badge}
                          </span>
                        )}
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom 12-col Grid: Copyright + Legal Links + Contact Block */}
          <div className="anduril-grid items-end pt-8 border-t border-white/10">
            <div className="col-span-12 md:col-span-8 flex flex-col gap-3">
              <p className="type-micro text-white/60 m-0">{siteConfig.brand.copyright}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {siteConfig.footer.legal.map((item) => (
                  <a
                    key={item}
                    href="#footer"
                    onClick={(e) => e.preventDefault()}
                    className="text-[0.82rem] text-white/45 hover:text-white no-underline transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 md:text-right mt-6 md:mt-0">
              <p className="type-micro text-white/45 m-0 mb-1.5">INQUIRIES &amp; PARTNERSHIPS</p>
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="link-underline text-[1rem] text-white hover:text-[#dff140] no-underline transition-colors"
              >
                <span className="link-text">{siteConfig.brand.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#dff140]" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Signature Acid-Lime (#DFF140) ScrollToButton */}
      <button
        type="button"
        onClick={() => onNavigate('#hero')}
        aria-label="Scroll back to top"
        className={`fixed bottom-4 right-4 z-[90] w-16 h-16 bg-[#dff140] text-[#010101] border-0 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all duration-300 chamfer-tl hover:bg-[#eff8a0] ${
          showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-12 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4 stroke-[2.2]" />
        <span className="type-micro text-[0.65rem] font-bold">TOP</span>
      </button>
    </>
  );
}
