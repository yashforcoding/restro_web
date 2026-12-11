import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { EditorialImage, MagneticButton, MaskedHeading, RevealUp } from './MotionPrimitives';

export default function SignatureExperienceBanner() {
  const bannerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const scrollToReserve = (e) => {
    const el = document.querySelector('#reserve');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={bannerRef}
      className="relative py-28 sm:py-36 lg:py-44 overflow-hidden bg-[#141310] border-y border-[#322E27]"
    >
      {/* Parallax Dramatic Backdrop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 scale-110 z-0"
      >
        <EditorialImage
          src={IMAGES.grillFire}
          alt="Glowing wood-fired hearth flames inside Kalsang Restaurant & Cafe"
          fallbackTitle="The Hearth Tasting"
          className="w-full h-full object-cover brightness-[0.38] contrast-125"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#141310]/95 via-[#141310]/70 to-[#141310]/90"
      />

      {/* Subtle Ambient Motion Rings */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { rotate: ringRotate }}
        className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full border border-[#D76B32]/20 border-dashed z-10 pointer-events-none hidden md:block"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { scale: [1, 1.08, 1], opacity: [0.22, 0.38, 0.22] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#D76B32]/20 blur-[110px] z-10 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <RevealUp>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D76B32]/50 bg-[#141310]/70 backdrop-blur-md text-[11px] uppercase tracking-[0.24em] text-[#E68550]">
            <Flame className="w-3.5 h-3.5 text-[#D76B32]" />
            <span>Limited Seating &bull; Friday &amp; Saturday Nights</span>
          </div>
        </RevealUp>

        <h2 className="mt-8 font-serif font-light text-5xl sm:text-7xl lg:text-8xl tracking-[-0.02em] leading-[0.95] text-[#F3EBDD]">
          <MaskedHeading>The Nine-Course</MaskedHeading>
          <MaskedHeading delay={0.12} className="italic text-[#D76B32]">
            Hearth Tasting
          </MaskedHeading>
        </h2>

        <RevealUp delay={0.22}>
          <p className="mt-7 max-w-2xl mx-auto text-base sm:text-lg text-[#C8BFA8] font-light leading-relaxed">
            An intimate two-and-a-half-hour culinary progression cooked entirely over live tamarind
            and white-oak embers, paired with smoked botanical elixirs.{' '}
            <span className="text-[#F3EBDD] font-normal">₹5,400 per guest (Demo Tasting).</span>
          </p>
        </RevealUp>

        <RevealUp delay={0.32} className="mt-10 flex justify-center">
          <MagneticButton
            as="a"
            href="#reserve"
            onClick={scrollToReserve}
            className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-[#F3EBDD] hover:bg-[#D76B32] text-[#141310] text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
          >
            <span>Request Hearth Table</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </RevealUp>
      </div>
    </section>
  );
}
