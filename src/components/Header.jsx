import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

export function Header({ onSelectProduct, onNavigate }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeDomain = siteConfig.navDomains.find((d) => d.id === activeMenu);

  const searchResults = searchQuery.trim()
    ? [
        ...siteConfig.products
          .filter(
            (p) =>
              p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.category.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((p) => ({
            type: 'DIVISION',
            title: p.title,
            subtitle: p.description,
            action: () => {
              setActiveMenu(null);
              onSelectProduct(p);
            },
          })),
        ...siteConfig.news.articles
          .filter((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((a) => ({
            type: 'CASE STUDY',
            title: a.title,
            subtitle: a.date,
            action: () => {
              setActiveMenu(null);
              onNavigate('#news');
            },
          })),
      ]
    : [];

  const handleLinkClick = (item) => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (item.productId) {
      const found = siteConfig.products.find((p) => p.id === item.productId);
      if (found) {
        onSelectProduct(found);
        return;
      }
    }
    if (item.href) {
      onNavigate(item.href);
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[100] text-white transition-colors duration-300"
      onMouseLeave={() => {
        if (activeMenu && activeMenu !== 'search') setActiveMenu(null);
      }}
    >
      {/* Top Frosted Glass Bar */}
      <div
        className={`relative z-[101] transition-all duration-300 ${
          scrolled || activeMenu || mobileOpen
            ? 'bg-[#010101]/82 backdrop-blur-2xl border-b border-white/10'
            : 'bg-gradient-to-b from-[#010101]/80 via-[#010101]/35 to-transparent'
        }`}
      >
        <div className="anduril-grid items-center py-5 !my-0">
          {/* Left Brand Wordmark */}
          <div className="col-span-7 md:col-span-3 flex items-center gap-3">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                setActiveMenu(null);
                onNavigate('#hero');
              }}
              className="group inline-flex items-center gap-2.5 text-white no-underline"
            >
              <span className="w-5 h-5 border border-white/80 flex items-center justify-center relative shrink-0">
                <span className="w-1.5 h-1.5 bg-[#dff140] transition-transform duration-300 group-hover:scale-125" />
              </span>
              <span className="flex flex-col leading-none whitespace-nowrap">
                <span className="text-[0.92rem] lg:text-[1rem] font-bold tracking-[0.16em] uppercase">
                  {siteConfig.brand.name}
                </span>
                <span className="text-[0.55rem] tracking-[0.24em] text-white/55 uppercase mt-0.5">
                  {siteConfig.brand.subName}
                </span>
              </span>
            </a>
          </div>

          {/* Center Divisions (Desktop) */}
          <nav
            aria-label="Engineering Divisions"
            className="hidden md:flex md:col-span-6 items-center justify-center gap-7 lg:gap-9"
          >
            {siteConfig.navDomains.map((domain) => {
              const isOpen = activeMenu === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onMouseEnter={() => setActiveMenu(domain.id)}
                  onClick={() => setActiveMenu(isOpen ? null : domain.id)}
                  className={`relative py-1 text-[0.94rem] tracking-[-0.01em] transition-opacity duration-200 cursor-pointer bg-transparent border-0 ${
                    isOpen
                      ? 'text-[#dff140] opacity-100'
                      : activeMenu && activeMenu !== domain.id
                      ? 'text-white/50 hover:text-white'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {domain.label}
                  <span
                    className={`absolute left-0 -bottom-1 h-[1px] bg-[#dff140] transition-all duration-300 ${
                      isOpen ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="col-span-5 md:col-span-3 flex items-center justify-end gap-4 lg:gap-6">
            <button
              type="button"
              onMouseEnter={() => setActiveMenu('company')}
              onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
              className={`hidden md:inline-flex items-center gap-1.5 text-[0.94rem] bg-transparent border-0 cursor-pointer transition-colors ${
                activeMenu === 'company' ? 'text-[#dff140]' : 'text-white/85 hover:text-white'
              }`}
            >
              Company
            </button>

            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'search' ? null : 'search')}
              aria-label="Toggle Search"
              className={`inline-flex items-center justify-center w-8 h-8 border transition-colors cursor-pointer ${
                activeMenu === 'search'
                  ? 'border-[#dff140] text-[#dff140] bg-[#dff140]/10'
                  : 'border-white/25 text-white/85 hover:border-white hover:text-white bg-transparent'
              }`}
            >
              {activeMenu === 'search' ? <X className="w-4 h-4" /> : <Search className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Mobile Menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-white/25 text-white bg-transparent cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega-Navigation Drawer */}
      {activeDomain && (
        <div className="hidden md:block bg-[#010101]/95 backdrop-blur-3xl border-b border-white/15 shadow-2xl">
          <div className="anduril-grid py-10">
            <div className="col-span-4 pr-6 flex flex-col justify-between border-r border-white/10">
              <div>
                <p className="type-micro text-[#dff140] mb-3">{activeDomain.eyebrow}</p>
                <h3 className="text-[2rem] font-normal tracking-[-0.04em] leading-tight mb-4">
                  {activeDomain.label}
                </h3>
                <p className="text-[0.92rem] text-white/65 leading-relaxed">{activeDomain.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveMenu(null);
                  onNavigate('#lattice-3d');
                }}
                className="link-underline type-label text-white mt-8 bg-transparent border-0 cursor-pointer p-0 w-fit"
              >
                <span className="link-text">Open 3D CAD Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#dff140]" />
              </button>
            </div>

            {activeDomain.columns.map((col) => (
              <div key={col.heading} className="col-span-2 flex flex-col gap-3">
                <p className="type-label text-white/45 mb-1">{col.heading}</p>
                <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(link)}
                        className="group inline-flex items-center gap-1.5 text-left text-[0.98rem] text-white/80 hover:text-[#dff140] transition-colors bg-transparent border-0 p-0 cursor-pointer"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Featured Real Photo/Video Card */}
            <div className="col-span-4">
              <button
                type="button"
                onClick={() => handleLinkClick(activeDomain.featured)}
                className="group relative w-full h-56 rounded-[2px] overflow-hidden border border-white/15 text-left cursor-pointer block p-0 bg-[#0b0c0d]"
              >
                <MediaFrame
                  image={activeDomain.featured.image}
                  video={activeDomain.featured.video}
                  alt={activeDomain.featured.title}
                  grade="industrial"
                />
                <div className="media-scrim absolute inset-0" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10">
                  <div>
                    <p className="type-micro text-[#dff140] mb-1">FEATURED DIVISION</p>
                    <p className="text-[1.15rem] font-semibold text-white leading-tight m-0">
                      {activeDomain.featured.title}
                    </p>
                    <p className="text-[0.8rem] text-white/75 m-0 mt-0.5">
                      {activeDomain.featured.subtitle}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-white/40 bg-black/40 flex items-center justify-center text-white group-hover:bg-[#dff140] group-hover:border-[#dff140] group-hover:text-black transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Company Dropdown */}
      {activeMenu === 'company' && (
        <div className="hidden md:block bg-[#010101]/95 backdrop-blur-3xl border-b border-white/15 shadow-2xl">
          <div className="anduril-grid py-10">
            <div className="col-span-5 pr-8 border-r border-white/10">
              <p className="type-micro text-[#dff140] mb-3">ENGINEERING ENTERPRISE</p>
              <h3 className="text-[1.8rem] font-medium tracking-[-0.03em] mb-3">
                {siteConfig.companyMenu.title}
              </h3>
              <p className="text-[0.95rem] text-white/65 leading-relaxed">
                {siteConfig.companyMenu.description}
              </p>
            </div>
            <div className="col-span-4 flex flex-col gap-3 pl-4">
              <p className="type-label text-white/45 mb-1">Explore</p>
              {siteConfig.companyMenu.links.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item)}
                  className="group w-fit inline-flex items-center gap-2 text-[1.12rem] text-white/85 hover:text-[#dff140] bg-transparent border-0 p-0 cursor-pointer transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                </button>
              ))}
            </div>
            <div className="col-span-3 flex flex-col justify-end items-end text-right">
              <p className="type-micro text-white/45 mb-2">CERTIFICATIONS &amp; HQ</p>
              <p className="type-micro text-white/80">{siteConfig.brand.location}</p>
              <p className="type-micro text-[#dff140] mt-2">{siteConfig.brand.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Search Drawer */}
      {activeMenu === 'search' && (
        <div className="bg-[#010101]/96 backdrop-blur-3xl border-b border-white/15 shadow-2xl">
          <div className="anduril-grid py-8">
            <div className="col-span-12">
              <label className="type-micro text-white/50 block mb-2">
                SEARCH CAPABILITIES, FACILITIES, AND CASE STUDIES
              </label>
              <div className="flex items-center gap-3 border-b border-white/30 pb-3 focus-within:border-[#dff140] transition-colors">
                <Search className="w-5 h-5 text-[#dff140]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try CNC, Welding, Structural Steel, Turbine, Robotics, Plant..."
                  className="w-full bg-transparent text-white text-[1.35rem] tracking-[-0.02em] placeholder:text-white/30 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="type-micro text-white/60 hover:text-white bg-transparent border-0 cursor-pointer"
                  >
                    CLEAR
                  </button>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
                {searchQuery.trim() === '' ? (
                  siteConfig.products.slice(0, 3).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveMenu(null);
                        onSelectProduct(p);
                      }}
                      className="text-left p-4 border border-white/10 hover:border-[#dff140] bg-white/[0.02] hover:bg-white/[0.05] transition-colors cursor-pointer"
                    >
                      <p className="type-micro text-[#dff140] mb-1">{p.category}</p>
                      <p className="text-[1.05rem] font-semibold text-white m-0">{p.title}</p>
                      <p className="text-[0.82rem] text-white/60 m-0 mt-1">{p.description}</p>
                    </button>
                  ))
                ) : searchResults.length > 0 ? (
                  searchResults.map((res, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={res.action}
                      className="text-left p-4 border border-white/10 hover:border-[#dff140] bg-white/[0.02] hover:bg-white/[0.05] transition-colors cursor-pointer"
                    >
                      <p className="type-micro text-[#dff140] mb-1">{res.type}</p>
                      <p className="text-[1rem] font-medium text-white m-0">{res.title}</p>
                      <p className="text-[0.82rem] text-white/60 m-0 mt-1">{res.subtitle}</p>
                    </button>
                  ))
                ) : (
                  <p className="text-white/50 text-sm col-span-3">
                    No matching engineering divisions or case studies for “{searchQuery}”.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-[68px] bg-[#010101] z-[99] overflow-y-auto px-5 py-8 border-t border-white/10">
          <div className="flex flex-col gap-6">
            {siteConfig.navDomains.map((d) => (
              <div key={d.id} className="border-b border-white/10 pb-5">
                <p className="type-micro text-[#dff140] mb-1">{d.eyebrow}</p>
                <h3 className="text-[1.75rem] font-medium mb-3">{d.label}</h3>
                <div className="grid grid-cols-2 gap-2">
                  {d.columns[0].links.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleLinkClick(item)}
                      className="text-left text-sm text-white/75 hover:text-[#dff140] py-1 bg-transparent border-0 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
