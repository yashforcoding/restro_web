import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCE_CARDS } from '../data/restaurantData';
import {
  EDITORIAL_EASE,
  ImageMaskReveal,
  MaskedHeading,
  RevealUp,
  SectionEyebrow
} from './MotionPrimitives';

export default function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-[#141310]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-18">
          <div>
            <RevealUp>
              <SectionEyebrow number="05" label="The Experience" />
            </RevealUp>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EBDD] leading-[1.06]">
              <MaskedHeading>Three Ways To Feel The Glow</MaskedHeading>
            </h2>
          </div>

          <RevealUp delay={0.16} className="max-w-md">
            <p className="text-sm sm:text-base text-[#C8BFA8] font-light leading-relaxed">
              Every corner of Kalsang Restaurant &amp; Cafe is staged around warmth, tactile materials, and the
              unhurried rhythm of open-fire cooking.
            </p>
          </RevealUp>
        </div>

        {/* Three Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
          {EXPERIENCE_CARDS.map((card, idx) => (
            <motion.article
              key={card.number}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.8, delay: idx * 0.12, ease: EDITORIAL_EASE }}
              className="group flex flex-col rounded-2xl bg-[#1A1814] border border-[#322E27]/80 hover:border-[#6E7358] transition-colors duration-500 overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageMaskReveal
                  src={card.image}
                  alt={card.alt}
                  fallbackTitle={card.title}
                  delay={idx * 0.1}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#141310]/80 backdrop-blur-md border border-[#F3EBDD]/15 font-mono text-xs text-[#D76B32]">
                  {card.number}
                </span>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F9574] font-mono">
                    {card.subtitle}
                  </p>
                  <h3 className="mt-2.5 font-serif text-3xl text-[#F3EBDD] group-hover:text-[#D76B32] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm text-[#C8BFA8]/85 font-light leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#322E27]/60 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8F8776]">
                  <span>Evening Service</span>
                  <span className="w-2 h-2 rounded-full bg-[#D76B32]/80" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
