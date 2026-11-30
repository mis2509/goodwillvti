import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GALLERY_TABS,
  GalleryCategoryId,
  GalleryPhoto,
} from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos: GalleryPhoto[] =
    activeCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredPhotos.length]);

  const handleCategoryChange = (category: GalleryCategoryId) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section
      id="gallery"
      className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
              Campus Gallery
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
              Life, Practical Training &amp; Campus Moments
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Real photographs from our Kilkodungalur campus, classroom theory
              sessions, bedside nursing and lab practicals, and student events.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredPhotos.map((photo, index) => (
            <article
              key={photo.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View larger photo: ${photo.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.caption}
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    photo.fit === 'contain'
                      ? 'object-contain bg-white p-3'
                      : `object-cover ${photo.position ?? 'object-center'}`
                  }`}
                  fallbackTitle={photo.title}
                  fallbackSubtitle={photo.categoryLabel}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-950/80 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-gold-600">
                    {photo.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-navy-900">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-navy-800 bg-navy-950 text-white"
          >
            <div className="flex items-center justify-between gap-4 border-b border-navy-800 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-gold-400">
                  {selectedPhoto.categoryLabel} ·{' '}
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {filteredPhotos.length}
                  </span>
                </p>
                <p className="truncate text-sm sm:text-base font-semibold text-white">
                  {selectedPhoto.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-navy-700 text-slate-200 hover:bg-navy-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/50 p-4 sm:p-6">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto max-w-full rounded-lg object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-950/85 border border-navy-700 text-white hover:bg-navy-800 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % filteredPhotos.length
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-950/85 border border-navy-700 text-white hover:bg-navy-800 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-navy-800 px-5 py-3.5 text-sm text-slate-300">
              {selectedPhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
