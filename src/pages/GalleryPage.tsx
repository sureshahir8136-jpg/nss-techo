import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2, Camera } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { GALLERY_DATA, GalleryCategory, GalleryItem } from '../data/siteData';

type GalleryFilter = 'All' | GalleryCategory;

const CATEGORIES: GalleryFilter[] = [
  'All',
  'Camps',
  'Activities',
  'Events',
  'Celebrations',
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <div className="space-y-14 pb-20">
      <PageHeader
        kicker="Visual Archive"
        title="NSS Techo Photo Gallery"
        description="Illustrative volunteering photographs organized by category. Replace these placeholder images with original NSS Techo photographs in src/data/siteData.ts."
      />

      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#1769D2]/15 bg-white/75 backdrop-blur-md p-1.5 shadow-sm"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1769D2] text-white shadow-sm'
                      : 'text-[#0B1F46]/75 hover:bg-[#EAF4FF] hover:text-[#0B1F46]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-[#0B1F46]/70">
            <Camera className="h-4 w-4 text-[#1769D2]" />
            <span>Click any image to open Lightbox preview</span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group glass-card rounded-3xl overflow-hidden text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF4FF]">
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#0B1F46] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1769D2]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0B1F46]/60">{item.dateLabel}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#0B1F46]">
                  {item.title}
                </h2>
                <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F46]/88 backdrop-blur-md p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div className="text-xs sm:text-sm text-sky-200">
                <span>{activeItem.category}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="font-mono-num">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-[#0B1F46] border border-white/20 shadow-2xl">
              <div className="aspect-[16/10] w-full">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-contain bg-[#06132c]"
                />
              </div>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F46]/75 text-white border border-white/25 hover:bg-[#1769D2] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F46]/75 text-white border border-white/25 hover:bg-[#1769D2] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="glass-dark rounded-2xl p-4 sm:p-5 text-white space-y-1">
              <h3 className="font-display text-lg font-bold">
                {activeItem.title}
              </h3>
              <p className="text-sm text-sky-100/85">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
