import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryPhoto, LOOKBOOK_GALLERY } from '../data/plannerData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? LOOKBOOK_GALLERY[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % LOOKBOOK_GALLERY.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + LOOKBOOK_GALLERY.length) % LOOKBOOK_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      className="scroll-mt-16 border-t border-[#E2DDD3] bg-[#F1EFE9]/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#5C574F]">
              Visual Lookbook
            </p>
            <h2 className="font-display text-balance mt-2 text-[clamp(2rem,3vw,2.85rem)] font-semibold leading-[1.12] tracking-tight text-[#1C1B18]">
              Designed for every moment between engagement and the final toast
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C574F]">
            Explore scenes inspired by each section of the workbook. Select any
            photograph to view full-screen details.
          </p>
        </div>

        {/* Asymmetric editorial grid using all 6 bespoke images */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {LOOKBOOK_GALLERY.map((photo, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                ? 'md:col-span-5'
                : idx === 2
                ? 'md:col-span-4'
                : idx === 3
                ? 'md:col-span-4'
                : idx === 4
                ? 'md:col-span-4'
                : 'md:col-span-12';

            const aspectClass =
              idx === 5
                ? 'aspect-[16/9] md:aspect-[21/8]'
                : idx === 0
                ? 'aspect-[16/10] md:h-[360px]'
                : idx === 1
                ? 'aspect-[16/10] md:h-[360px]'
                : 'aspect-[4/3]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open gallery image: ${photo.title}`}
                className={`group relative overflow-hidden rounded-sm border border-[#E2DDD3] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 ${spanClass}`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${aspectClass}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B18]/80 via-[#1C1B18]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                  <div>
                    <p className="text-xs font-medium text-white/80">
                      {photo.chapter}
                    </p>
                    <p className="font-display mt-0.5 text-xl font-medium leading-tight text-white sm:text-2xl">
                      {photo.title}
                    </p>
                    {idx === 5 && (
                      <p className="mt-1 max-w-2xl text-sm text-white/85">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-[#1C1B18]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B18]/90 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-sm border border-white/15 bg-[#1C1B18] text-white"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-white/75">
                <span className="font-mono tabular-nums">
                  {selectedIndex + 1} / {LOOKBOOK_GALLERY.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedPhoto.chapter}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black/40">
              <ResilientImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fallbackTitle={selectedPhoto.title}
                className="max-h-[68vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + LOOKBOOK_GALLERY.length) %
                      LOOKBOOK_GALLERY.length
                  )
                }
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#1C1B18]/75 text-white transition-colors hover:bg-[#1C1B18]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % LOOKBOOK_GALLERY.length)
                }
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#1C1B18]/75 text-white transition-colors hover:bg-[#1C1B18]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-5">
              <h3 className="font-display text-2xl font-medium text-white">
                {selectedPhoto.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-white/80">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
