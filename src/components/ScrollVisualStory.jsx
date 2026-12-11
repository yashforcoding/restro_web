import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { STORY_CHAPTERS } from '../data/restaurantData';
import { EDITORIAL_EASE, EditorialImage, MaskedHeading, RevealUp, SectionEyebrow } from './MotionPrimitives';

function StoryChapterRow({ chapter, index }) {
  const rowRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isReversed = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start']
  });

  // Differential scroll speeds between imagery and editorial text
  const imageY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const textY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.04]);

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-12 sm:py-16 border-t border-[#322E27]/70"
    >
      {/* Large Progressive Image */}
      <div
        className={`lg:col-span-7 ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        } overflow-hidden rounded-2xl border border-[#322E27]/80 bg-[#1E1C18]`}
      >
        <motion.div
          initial={prefersReduced ? false : { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 }}
          whileInView={prefersReduced ? {} : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
          className="aspect-[16/10] w-full overflow-hidden"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
            className="w-full h-full"
          >
            <EditorialImage
              src={chapter.image}
              alt={chapter.alt}
              fallbackTitle={chapter.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Differential Speed Text Column */}
      <motion.div
        style={prefersReduced ? undefined : { y: textY }}
        className={`lg:col-span-5 ${isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'}`}
      >
        <RevealUp>
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D76B32]">
            {chapter.step}
          </span>
        </RevealUp>

        <h3 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#F3EBDD] leading-[1.08]">
          <MaskedHeading delay={0.08}>{chapter.title}</MaskedHeading>
        </h3>

        <RevealUp delay={0.18}>
          <p className="mt-6 text-base text-[#C8BFA8] font-light leading-relaxed">
            {chapter.copy}
          </p>
        </RevealUp>
      </motion.div>
    </div>
  );
}

export default function ScrollVisualStory() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#181612] overflow-hidden">
      {/* Subtle Ambient Radial Light */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[24rem] bg-[#D76B32]/8 blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <RevealUp>
            <SectionEyebrow number="04" label="Fire Choreography" />
          </RevealUp>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EBDD] leading-[1.05]">
            <MaskedHeading>From Raw Timber To Refined Plate</MaskedHeading>
          </h2>
        </div>

        <div>
          {STORY_CHAPTERS.map((chapter, idx) => (
            <StoryChapterRow key={chapter.step} chapter={chapter} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
