import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import {
  EDITORIAL_EASE,
  EditorialImage,
  MaskedHeading,
  RevealUp,
  SectionEyebrow
} from './MotionPrimitives';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReduced = useReducedMotion();

  const selectedItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-[#181612]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <RevealUp>
              <SectionEyebrow number="06" label="Visual Journal" />
            </RevealUp>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EBDD]">
              <MaskedHeading>Shadows, Ember &amp; Plate</MaskedHeading>
            </h2>
          </div>

          <RevealUp delay={0.14}>
            <p className="text-sm text-[#8F8776] max-w-xs font-light">
              Select any photograph to inspect details inside our full-screen editorial lightbox.
            </p>
          </RevealUp>
        </div>

        {/* Asymmetric Masonry-Style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[240px] sm:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.06, ease: EDITORIAL_EASE }}
              className={`group relative overflow-hidden rounded-2xl border border-[#322E27]/80 bg-[#141310] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D76B32] ${item.span}`}
            >
              <EditorialImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141310]/90 via-[#141310]/20 to-transparent opacity-70 md:opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="w-9 h-9 rounded-full bg-[#141310]/70 backdrop-blur-md border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="md:translate-y-3 group-hover:translate-y-0 md:opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D76B32]">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F3EBDD] mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#141310]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-[#1A1814] border border-[#322E27] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#141310]/80 border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] hover:border-[#D76B32] hover:text-[#D76B32] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] max-h-[75vh] w-full bg-[#141310]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedItem.id}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full"
                  >
                    <EditorialImage
                      src={selectedItem.image}
                      alt={selectedItem.alt}
                      fallbackTitle={selectedItem.title}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Previous / Next Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141310]/80 border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] hover:border-[#D76B32] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141310]/80 border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] hover:border-[#D76B32] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-4 flex items-center justify-between border-t border-[#322E27]">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D76B32]">
                    {selectedItem.category}
                  </span>
                  <p className="font-serif text-xl text-[#F3EBDD]">{selectedItem.title}</p>
                </div>
                <span className="font-mono text-xs text-[#8F8776]">
                  0{selectedIndex + 1} / 0{GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
