import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';
import { EDITORIAL_EASE, MaskedHeading, RevealUp, SectionEyebrow } from './MotionPrimitives';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();

  const current = TESTIMONIALS[index];

  const paginate = (dir) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#141310] border-t border-[#322E27]/60 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <RevealUp>
            <SectionEyebrow number="07" label="Guest Impressions (Fictional Demo)" align="center" />
          </RevealUp>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-light text-[#F3EBDD]">
            <MaskedHeading>Words Around The Table</MaskedHeading>
          </h2>
          <RevealUp delay={0.12}>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#8F8776]">
              Illustrative fictional reviews created for this restaurant portfolio concept
            </p>
          </RevealUp>
        </div>

        {/* Slider Frame */}
        <div className="mt-14 relative rounded-3xl bg-[#1A1814] border border-[#322E27] p-8 sm:p-12 md:p-14">
          <Quote
            aria-hidden="true"
            className="w-10 h-10 text-[#D76B32]/25 mb-6 mx-auto sm:mx-0"
          />

          <div className="min-h-[210px] sm:min-h-[175px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? 40 : -40 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -40 : 40 }
                }
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="w-full"
              >
                {/* Star Ratings */}
                <div
                  className="flex items-center justify-center sm:justify-start gap-1.5 mb-5"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#D76B32] text-[#D76B32]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E7358]">
                    {current.visitType}
                  </span>
                </div>

                <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#F3EBDD] leading-[1.35] text-center sm:text-left">
                  “{current.quote}”
                </blockquote>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#322E27]/70 pt-6 text-center sm:text-left">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#F3EBDD]">
                      {current.author}
                    </p>
                    <p className="text-xs text-[#8F8776] mt-0.5">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  aria-label={`View fictional testimonial ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === index ? 'w-8 bg-[#D76B32]' : 'w-2 bg-[#322E27] hover:bg-[#8F8776]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#322E27] hover:border-[#D76B32] flex items-center justify-center text-[#F3EBDD] hover:text-[#D76B32] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-[#322E27] hover:border-[#D76B32] flex items-center justify-center text-[#F3EBDD] hover:text-[#D76B32] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
