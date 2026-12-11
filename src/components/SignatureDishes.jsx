import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Flame } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import {
  EDITORIAL_EASE,
  EditorialImage,
  MagneticButton,
  MaskedHeading,
  RevealUp,
  SectionEyebrow
} from './MotionPrimitives';

export default function SignatureDishes() {
  const prefersReduced = useReducedMotion();

  const scrollToMenu = (e) => {
    const el = document.querySelector('#menu');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#1A1814] border-y border-[#322E27]/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-16">
          <div>
            <RevealUp>
              <SectionEyebrow number="02" label="Signature Creations" />
            </RevealUp>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EBDD] leading-[1.06]">
              <MaskedHeading>Plates Forged in Smoke</MaskedHeading>
            </h2>
          </div>

          <RevealUp delay={0.15} className="max-w-sm">
            <p className="text-sm sm:text-base text-[#C8BFA8] font-light leading-relaxed">
              Four cornerstone dishes defining our seasonal fire kitchen—each balanced between
              char, richness, and aromatic spice.
            </p>
          </RevealUp>
        </div>

        {/* 4 Interactive Signature Dish Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.1, ease: EDITORIAL_EASE }}
              whileHover={prefersReduced ? undefined : { y: -6 }}
              className="group relative flex flex-col rounded-2xl bg-[#141310] border border-[#322E27]/80 hover:border-[#D76B32]/60 overflow-hidden transition-colors duration-500 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
            >
              {/* Dish Photography with Hover Zoom & Subtle Drift */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#1E1C18]">
                <EditorialImage
                  src={dish.image}
                  alt={dish.alt}
                  fallbackTitle={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:translate-x-1"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141310] via-[#141310]/20 to-transparent opacity-80"
                />

                {/* Top Floating Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141310]/75 backdrop-blur-md border border-[#F3EBDD]/15 text-[10px] uppercase tracking-[0.18em] text-[#F3EBDD]">
                    <Flame className="w-3 h-3 text-[#D76B32]" />
                    {dish.tag}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#D76B32] text-[#141310] font-mono text-xs font-semibold">
                    {dish.price}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="flex-1 flex flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6E7358]">
                    {dish.category}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-[#F3EBDD] group-hover:text-[#D76B32] transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#8F8776] font-light leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#322E27]/70 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#C8BFA8]">
                  <span>Tasting Portion</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D76B32] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explore Full Menu CTA */}
        <RevealUp delay={0.2} className="mt-14 flex justify-center">
          <MagneticButton
            as="a"
            href="#menu"
            onClick={scrollToMenu}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-[#D76B32]/70 hover:bg-[#D76B32] text-[#F3EBDD] hover:text-[#141310] text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300"
          >
            <span>Explore Full Menu</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </RevealUp>
      </div>
    </section>
  );
}
