import React, { useState } from 'react';
import { ArrowUpRight, Crosshair, Layers, Rotate3d } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Product3DCanvas } from './webgl/Product3DCanvas';

const EXPLORER_ITEMS = [
  siteConfig.products.find((p) => p.id === 'cnc-machining'),
  siteConfig.products.find((p) => p.id === 'robotic-automation'),
  siteConfig.products.find((p) => p.id === 'structural-steel'),
  siteConfig.products.find((p) => p.id === 'robotic-welding'),
  siteConfig.products.find((p) => p.id === 'forge-os'),
].filter(Boolean);

const VIEW_MODES = [
  { id: 'solid', label: 'METALLIC CAD' },
  { id: 'wireframe', label: 'FEA WIREFRAME' },
  { id: 'lidar', label: 'LASER METROLOGY' },
];

export function LatticeExplorerSection({ onInspectFullscreen }) {
  const [selected, setSelected] = useState(EXPLORER_ITEMS[0]);
  const [viewMode, setViewMode] = useState('solid');
  const [hotspotIdx, setHotspotIdx] = useState(0);

  const activeHotspot = selected.hotspots?.[hotspotIdx] || selected.hotspots?.[0];

  const handleSelectPlatform = (item) => {
    setSelected(item);
    setHotspotIdx(0);
  };

  return (
    <section
      id="lattice-3d"
      className="w-full bg-[#010101] text-white border-t border-white/10 py-20 md:py-28 relative overflow-hidden"
    >
      <div className="anduril-grid items-end mb-10">
        <div className="col-span-12 md:col-span-6">
          <p className="type-micro text-[#dff140] mb-3">INTERACTIVE WEBGL // 3D CAD &amp; DIGITAL TWIN</p>
          <h2 className="type-display-lg text-[2.3rem] md:text-[3.4rem] m-0">
            Inspect Our Engineering Assemblies
          </h2>
        </div>
        <div className="col-span-12 md:col-span-6 flex flex-col md:items-end justify-end gap-4">
          <p className="text-white/65 text-[0.98rem] max-w-md md:text-right m-0">
            Drag anywhere in the viewport to inspect 3D mechanical assemblies, switch between metallic CAD, FEA mesh, and laser-metrology modes, or select subsystem callouts.
          </p>
          <div className="flex flex-wrap gap-2">
            {VIEW_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setViewMode(m.id)}
                className={`type-micro px-3.5 py-2 border transition-all cursor-pointer ${
                  viewMode === m.id
                    ? 'bg-[#dff140] text-[#010101] border-[#dff140] font-bold'
                    : 'bg-transparent text-white/70 border-white/20 hover:border-white hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assembly Selector Tabs */}
      <div className="mx-5 md:mx-8 border-b border-white/15 mb-8 overflow-x-auto">
        <div className="flex items-center gap-7 min-w-max">
          {EXPLORER_ITEMS.map((item) => {
            const isActive = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPlatform(item)}
                className={`relative pb-4 text-[0.95rem] tracking-[-0.01em] bg-transparent border-0 cursor-pointer transition-opacity ${
                  isActive ? 'text-white opacity-100 font-semibold' : 'text-white opacity-45 hover:opacity-90'
                }`}
              >
                {item.title}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#dff140] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 12-Column Interactive Stage */}
      <div className="anduril-grid items-stretch">
        <div className="col-span-12 lg:col-span-8 relative h-[430px] md:h-[540px] rounded-[2px] border border-white/15 bg-[radial-gradient(circle_at_50%_40%,#151b1e_0%,#050607_68%,#010101_100%)] overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center select-none overflow-hidden">
            <span className="text-[3.5rem] md:text-[7rem] font-bold uppercase tracking-[-0.06em] text-white/[0.04] leading-none whitespace-nowrap">
              {selected.title}
            </span>
          </div>

          <Product3DCanvas
            modelType={selected.modelType}
            viewMode={viewMode}
            activeHotspotIndex={hotspotIdx}
          />

          <div className="pointer-events-none absolute top-4 left-5 right-5 flex items-center justify-between">
            <span className="type-micro text-[#dff140] flex items-center gap-2">
              <Rotate3d className="w-3.5 h-3.5" />
              DRAG TO ORBIT // REAL-TIME 3D CAD
            </span>
            <span className="type-micro text-white/50 hidden sm:inline">
              MODE: {viewMode === 'solid' ? 'METALLIC CAD' : viewMode === 'wireframe' ? 'FEA MESH' : 'LASER SCAN'}
            </span>
          </div>

          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {selected.hotspots?.map((hs, idx) => (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => setHotspotIdx(idx)}
                  className={`type-micro px-3 py-1.5 border transition-all cursor-pointer flex items-center gap-1.5 ${
                    hotspotIdx === idx
                      ? 'bg-[#dff140] text-[#010101] border-[#dff140] font-bold'
                      : 'bg-black/65 text-white/80 border-white/25 hover:border-white'
                  }`}
                >
                  <Crosshair className="w-3 h-3" />
                  0{idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onInspectFullscreen(selected)}
              className="type-micro px-3.5 py-2 bg-black/75 border border-white/25 text-white hover:border-[#dff140] hover:text-[#dff140] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              FULLSCREEN CAD
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col justify-between border border-white/15 bg-[#090b0c] p-6 md:p-7 rounded-[2px]">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div>
                <p className="type-micro text-[#dff140] mb-1">{selected.category}</p>
                <h3 className="text-[1.85rem] font-bold tracking-[-0.03em] m-0">{selected.title}</h3>
              </div>
              <Layers className="w-5 h-5 text-white/40" />
            </div>

            <p className="text-white/75 text-[0.94rem] leading-relaxed mb-6">{selected.summary}</p>

            {activeHotspot && (
              <div className="border border-[#dff140]/40 bg-[#dff140]/[0.05] p-4 mb-6 chamfer-tr">
                <p className="type-micro text-[#dff140] mb-1">
                  CALLOUT 0{hotspotIdx + 1} // INSPECTION POINT
                </p>
                <p className="text-[1rem] font-semibold text-white m-0 mb-1.5">{activeHotspot.label}</p>
                <p className="text-[0.86rem] text-white/75 leading-relaxed m-0">{activeHotspot.detail}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              {selected.specs.map((spec) => (
                <div key={spec.label} className="border-t border-white/15 pt-2.5">
                  <p className="type-micro text-white/45 m-0 mb-1">{spec.label}</p>
                  <p className="text-[0.94rem] font-medium text-white m-0">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onInspectFullscreen(selected)}
            className="mt-7 w-full py-3.5 px-5 bg-white text-[#010101] hover:bg-[#dff140] font-semibold text-[0.88rem] tracking-[0.02em] uppercase transition-colors cursor-pointer border-0 flex items-center justify-between"
          >
            <span>Open Full Specification Dossier</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
