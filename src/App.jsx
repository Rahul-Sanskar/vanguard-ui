import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { LoadingBar } from './components/LoadingBar';
import { Header } from './components/Header';
import { HomeHero } from './components/HomeHero';
import { FeaturedAnnouncement } from './components/FeaturedAnnouncement';
import { FeaturedProducts } from './components/FeaturedProducts';
import { LatticeExplorerSection } from './components/LatticeExplorerSection';
import { ArsenalSection } from './components/ArsenalSection';
import { NewsSection } from './components/NewsSection';
import { ManifestoSection } from './components/ManifestoSection';
import { Footer } from './components/Footer';
import { EditorialDrawer, Product3DModal } from './components/Modals';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editorialItem, setEditorialItem] = useState(null);
  const lenisRef = useRef(null);

  // Initialize Lenis smooth scroll matching Anduril's silky inertia
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scrolling when modal or drawer is open
  useEffect(() => {
    const isModalOpen = Boolean(selectedProduct || editorialItem);
    if (lenisRef.current) {
      if (isModalOpen) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
  }, [selectedProduct, editorialItem]);

  const handleNavigate = (selector) => {
    const target = document.querySelector(selector);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -64 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#010101] text-white">
      <LoadingBar />

      <Header
        onSelectProduct={(product) => setSelectedProduct(product)}
        onNavigate={handleNavigate}
      />

      <main>
        {/* 01. Full-Viewport WebGL Hero */}
        <HomeHero onScrollNext={() => handleNavigate('#announcement')} />

        {/* 02. Featured Wide Announcement Banner */}
        <FeaturedAnnouncement onNavigate={handleNavigate} />

        {/* 03. 12-Column Asymmetric Autonomous Product Bento Showcase */}
        <FeaturedProducts onSelectProduct={(product) => setSelectedProduct(product)} />

        {/* 04. Interactive Three.js 3D Global Lattice Mesh & Hardware Studio */}
        <LatticeExplorerSection onInspectFullscreen={(product) => setSelectedProduct(product)} />

        {/* 05. Industrial Mid-Gray (#8E9291) Arsenal Curtain-Wipe Section */}
        <ArsenalSection onOpenDetail={(item) => setEditorialItem(item)} />

        {/* 06. Warm Editorial Sand (#F1F0EA) News & Insights Section */}
        <NewsSection onOpenArticle={(article) => setEditorialItem(article)} />

        {/* 07. Dual Manifesto Cards (#505544 Olive & #8E9291 Mid-Gray) */}
        <ManifestoSection onOpenManifesto={(card) => setEditorialItem(card)} />
      </main>

      {/* 08. 12-Column Architectural Dark Footer + Acid-Lime Scroll-To-Top */}
      <Footer onNavigate={handleNavigate} />

      {/* Fullscreen Interactive 3D Hardware Inspector Modal */}
      <Product3DModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      {/* Slide-Over Editorial Reader for Newsroom & Manifestos */}
      <EditorialDrawer item={editorialItem} onClose={() => setEditorialItem(null)} />
    </div>
  );
}
