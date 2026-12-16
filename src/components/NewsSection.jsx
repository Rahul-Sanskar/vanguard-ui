import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

/**
 * Exact Anduril NewsFeaturedSlice adapted for Engineering Case Studies & Dispatches
 * using real high-resolution engineering photography.
 */
export function NewsSection({ onOpenArticle }) {
  const { heading, ctaLabel, highlighted, articles } = siteConfig.news;

  return (
    <section id="news" className="w-full bg-[#f1f0ea] text-[#010101] py-16 md:py-24">
      <div className="anduril-grid items-end mb-10">
        <div className="col-span-8 md:col-span-6">
          <p className="type-micro text-[#010101]/55 mb-2">PROJECT ARCHIVE // CASE STUDIES</p>
          <h2 className="type-display-lg text-[2.2rem] md:text-[3rem] m-0">{heading}</h2>
        </div>
        <div className="col-span-4 md:col-span-6 flex justify-end md:justify-start pb-1">
          <button
            type="button"
            onClick={() => onOpenArticle(highlighted)}
            className="link-underline type-label text-[#010101] bg-transparent border-0 p-0 cursor-pointer"
          >
            <span className="link-text">{ctaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="col-span-12 h-[1px] bg-[#010101]/45 mt-3" />
      </div>

      {/* Highlighted Feature Case Study */}
      <div className="anduril-grid mb-14">
        <article
          onClick={() => onOpenArticle(highlighted)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenArticle(highlighted);
            }
          }}
          className="group col-span-12 grid grid-cols-12 gap-5 items-start cursor-pointer"
        >
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between h-full gap-8 pr-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="type-micro text-[#010101]/65">{highlighted.date}</span>
                <span className="type-micro px-2 py-0.5 border border-[#010101]/35 text-[#010101]">
                  {highlighted.category}
                </span>
                <span className="type-micro text-[#010101]/50">{highlighted.readTime}</span>
              </div>
              <h3 className="text-[1.75rem] md:text-[2.25rem] font-normal tracking-[-0.035em] leading-[1.12] m-0 group-hover:underline decoration-1 underline-offset-4">
                {highlighted.title}
              </h3>
              <p className="text-[0.98rem] text-[#010101]/70 leading-relaxed m-0 max-w-lg">
                {highlighted.excerpt}
              </p>
            </div>

            <span className="link-underline type-label text-[#010101] w-fit">
              <span className="link-text">Read case study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="col-span-12 lg:col-span-7 aspect-[16/9] rounded-[2px] overflow-hidden border border-[#010101]/15">
            <MediaFrame image={highlighted.image} alt={highlighted.title} grade="editorial" />
          </div>
        </article>
      </div>

      {/* Horizontal Case Study Rows */}
      <div className="mx-5 md:mx-8">
        {articles.map((article) => (
          <article
            key={article.id}
            onClick={() => onOpenArticle(article)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenArticle(article);
              }
            }}
            className="group border-t border-[#010101]/40 py-7 md:py-9 grid grid-cols-12 gap-4 items-center cursor-pointer transition-colors hover:bg-[#010101]/[0.04] px-2 -mx-2"
          >
            <div className="col-span-12 md:col-span-3 flex items-center gap-4">
              <span className="type-micro text-[#010101]/65">{article.date}</span>
              <span className="type-micro px-2 py-0.5 border border-[#010101]/30">{article.category}</span>
            </div>

            <div className="col-span-11 md:col-span-7">
              <h4 className="text-[1.25rem] md:text-[1.5rem] font-normal tracking-[-0.025em] leading-[1.2] m-0">
                {article.title}
              </h4>
              <p className="text-[0.9rem] text-[#010101]/65 m-0 mt-1.5 hidden sm:block">
                {article.excerpt}
              </p>
            </div>

            <div className="col-span-1 md:col-span-2 flex justify-end">
              <span className="w-9 h-9 rounded-full border border-[#010101]/50 flex items-center justify-center text-[#010101] group-hover:bg-[#010101] group-hover:text-white transition-colors duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        ))}
        <div className="border-t border-[#010101]/40" />
      </div>
    </section>
  );
}
