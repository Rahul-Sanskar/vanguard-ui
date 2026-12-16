import React, { useEffect, useState } from 'react';
import { Crosshair, Rotate3d, X } from 'lucide-react';
import { Product3DCanvas } from './webgl/Product3DCanvas';
import { MediaFrame } from './MediaFrame';

/**
 * Full-Screen Interactive 3D Engineering CAD Inspector Modal
 */
export function Product3DModal({ product, onClose }) {
  const [viewMode, setViewMode] = useState('solid');
  const [hotspotIdx, setHotspotIdx] = useState(0);

  useEffect(() => {
    setHotspotIdx(0);
    setViewMode('solid');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[200] bg-[#010101]/95 backdrop-blur-xl text-white flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.title} 3D Engineering Inspector`}
    >
      <div className="flex items-center justify-between px-6 md:px-8 py-4 border-b border-white/15">
        <div className="flex items-center gap-4">
          <span className="w-2 h-2 rounded-full bg-[#dff140] animate-pulse-dot" />
          <span className="type-micro text-[#dff140]">{product.category}</span>
          <span className="type-micro text-white/35">//</span>
          <span className="text-[1.1rem] font-bold tracking-[-0.02em]">{product.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5">
            {['solid', 'wireframe', 'lidar'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setViewMode(m)}
                className={`type-micro px-3 py-1.5 border cursor-pointer transition-colors ${
                  viewMode === m
                    ? 'bg-[#dff140] text-[#010101] border-[#dff140] font-bold'
                    : 'bg-transparent text-white/70 border-white/20 hover:border-white'
                }`}
              >
                {m === 'solid' ? 'METALLIC CAD' : m === 'wireframe' ? 'FEA MESH' : 'LASER SCAN'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D Inspector"
            className="w-9 h-9 border border-white/25 hover:border-[#dff140] hover:text-[#dff140] flex items-center justify-center bg-transparent text-white cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-y-auto lg:overflow-hidden">
        <div className="lg:col-span-8 relative min-h-[380px] lg:min-h-0 bg-[radial-gradient(circle_at_50%_45%,#182024_0%,#050607_65%,#010101_100%)]">
          <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center select-none overflow-hidden">
            <span className="text-[4rem] md:text-[8.5rem] font-bold uppercase tracking-[-0.06em] text-white/[0.04] leading-none whitespace-nowrap">
              {product.title}
            </span>
          </div>

          <Product3DCanvas
            modelType={product.modelType}
            viewMode={viewMode}
            activeHotspotIndex={hotspotIdx}
          />

          <div className="pointer-events-none absolute bottom-5 left-6 flex items-center gap-2 type-micro text-white/55">
            <Rotate3d className="w-4 h-4 text-[#dff140]" />
            DRAG TO INSPECT 360° CAD ASSEMBLY
          </div>
        </div>

        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 p-6 md:p-8 flex flex-col justify-between overflow-y-auto bg-[#070809]">
          <div className="flex flex-col gap-6">
            <div>
              <p className="type-micro text-white/50 mb-1">ENGINEERING DIVISION</p>
              <h2 className="text-[2rem] font-bold tracking-[-0.04em] m-0">{product.title}</h2>
              <p className="text-[#dff140] text-[0.98rem] mt-1 m-0">{product.description}</p>
            </div>

            <div className="w-full h-36 rounded-[2px] overflow-hidden border border-white/15">
              <MediaFrame image={product.image} video={product.video} alt={product.title} hoverZoom={false} />
            </div>

            <p className="text-white/75 text-[0.94rem] leading-relaxed m-0">{product.summary}</p>

            <div>
              <p className="type-micro text-white/50 mb-2.5">KEY SUBSYSTEMS &amp; QA</p>
              <div className="flex flex-col gap-2">
                {product.hotspots?.map((hs, idx) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setHotspotIdx(idx)}
                    className={`text-left p-3.5 border transition-all cursor-pointer ${
                      hotspotIdx === idx
                        ? 'border-[#dff140] bg-[#dff140]/10 text-white'
                        : 'border-white/12 bg-white/[0.02] text-white/70 hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Crosshair
                        className={`w-3.5 h-3.5 ${hotspotIdx === idx ? 'text-[#dff140]' : 'text-white/40'}`}
                      />
                      <span className="type-micro text-[#dff140]">0{idx + 1}</span>
                      <span className="text-[0.92rem] font-semibold text-white">{hs.label}</span>
                    </div>
                    {hotspotIdx === idx && (
                      <p className="text-[0.84rem] text-white/75 m-0 pl-5 leading-relaxed">{hs.detail}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {product.specs.map((spec) => (
                <div key={spec.label} className="border-t border-white/15 pt-2.5">
                  <p className="type-micro text-white/45 m-0 mb-1">{spec.label}</p>
                  <p className="text-[0.94rem] font-medium text-white m-0">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial Side Drawer for Project Case Studies, Facilities, and Technical Papers
 */
export function EditorialDrawer({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const paragraphs = item.body || item.paragraphs || [item.description || item.summary];

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-md flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl h-full bg-[#f1f0ea] text-[#010101] overflow-y-auto p-7 md:p-11 flex flex-col gap-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#010101]/25 pb-4">
          <div className="flex items-center gap-3">
            <span className="type-micro text-[#010101]/65">
              {item.date || item.label || 'ENGINEERING BRIEFING'}
            </span>
            {item.category && (
              <span className="type-micro px-2 py-0.5 border border-[#010101]/35">{item.category}</span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Reader"
            className="w-9 h-9 rounded-full border border-[#010101]/40 hover:bg-[#010101] hover:text-white flex items-center justify-center bg-transparent text-[#010101] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-[2rem] md:text-[2.5rem] font-bold tracking-[-0.04em] leading-[1.08] m-0 whitespace-pre-line">
          {item.title}
        </h2>

        {(item.subtitle || item.excerpt || item.summary) && (
          <p className="text-[1.1rem] text-[#010101]/75 leading-relaxed m-0">
            {item.subtitle || item.excerpt || item.summary}
          </p>
        )}

        {(item.image || item.video) && (
          <div className="w-full aspect-[16/9] rounded-[2px] overflow-hidden border border-[#010101]/15">
            <MediaFrame
              image={item.image}
              video={item.video}
              alt={item.title}
              grade="editorial"
              hoverZoom={false}
            />
          </div>
        )}

        <div className="flex flex-col gap-5">
          {paragraphs.map((p, idx) => (
            <p key={idx} className="text-[1.02rem] leading-[1.7] text-[#010101]/85 m-0">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
