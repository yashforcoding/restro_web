import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { EDITORIAL_EASE, EditorialImage, MagneticButton } from './MotionPrimitives';

export default function HeroSection() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const titleLines = ['A Taste', 'Beyond Ordinary'];

  const scrollToSection = (e, selector) => {
    const el = document.querySelector(selector);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-end pb-14 pt-32 sm:pb-20 overflow-hidden bg-[#141310]"
    >
      {/* Parallax Cinematic Backdrop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <EditorialImage
          src={IMAGES.heroDining}
          alt="Moody candlelit luxury dining room at Kalsang Restaurant & Cafe"
          priority
          fallbackTitle="Kalsang Restaurant & Cafe"
          className="w-full h-full object-cover brightness-[0.68] contrast-[1.06]"
        />
      </motion.div>

      {/* Rich Atmospheric Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-b from-[#141310]/85 via-[#141310]/40 to-[#141310]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#141310]/90 via-[#141310]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-[36rem] h-[36rem] rounded-full bg-[#D76B32]/15 blur-[130px] z-10 pointer-events-none"
      />

      {/* Main Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-4xl">
          {/* Editorial Top Badge */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#F3EBDD]/15 bg-[#141310]/65 backdrop-blur-md mb-5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D76B32]" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#F3EBDD]/90">
              Pure Vegetarian Hearth &bull; Portfolio Showcase
            </span>
          </motion.div>

          {/* Prominent Restaurant Name Display */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.14em] uppercase text-[#D76B32] mb-3"
          >
            Kalsang Restaurant &amp; Cafe
          </motion.p>

          {/* Oversized Staggered Headline */}
          <h1 className="font-serif font-light text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-[0.94] tracking-[-0.02em] text-[#F3EBDD]">
            {titleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.22 + i * 0.14,
                    ease: EDITORIAL_EASE
                  }}
                  className={`block ${i === 1 ? 'italic text-[#F3EBDD] md:pl-14' : ''}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subtitle & CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-[#F3EBDD]/15 pt-8">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease: EDITORIAL_EASE }}
              className="text-base sm:text-lg text-[#C8BFA8] max-w-md font-light leading-relaxed"
            >
              Experience the Art of Fire, Flavour &amp; Fine Dining.
              <span className="block text-xs uppercase tracking-[0.22em] text-[#8F8776] mt-2">
                Open-Hearth Cuisine &bull; Seasonal Tasting Room
              </span>
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="#menu"
                onClick={(e) => scrollToSection(e, '#menu')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#D76B32] hover:bg-[#E68550] text-[#141310] text-xs font-semibold uppercase tracking-[0.2em] transition-colors shadow-[0_10px_35px_rgba(215,107,50,0.32)]"
              >
                <span>Explore Menu</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#reserve"
                onClick={(e) => scrollToSection(e, '#reserve')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-[#F3EBDD]/30 hover:border-[#D76B32] bg-[#141310]/55 backdrop-blur-md text-[#F3EBDD] hover:text-[#D76B32] text-xs font-medium uppercase tracking-[0.2em] transition-colors"
              >
                <span>Reserve a Table</span>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.a
          href="#story"
          onClick={(e) => scrollToSection(e, '#story')}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          aria-label="Scroll to Brand Story"
          className="mt-12 sm:mt-16 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#8F8776] hover:text-[#F3EBDD] transition-colors group"
        >
          <span className="relative w-5 h-9 rounded-full border border-[#F3EBDD]/25 flex justify-center pt-1.5">
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-[#D76B32]"
            />
          </span>
          <span>Scroll to Discover</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
