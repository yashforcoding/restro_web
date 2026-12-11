import React from 'react';
import { IMAGES, STORY_STATS } from '../data/restaurantData';
import {
  AnimatedCounter,
  ImageMaskReveal,
  MaskedHeading,
  ParallaxFrame,
  RevealUp,
  SectionEyebrow
} from './MotionPrimitives';

export default function BrandStory() {
  return (
    <section
      id="story"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#141310] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetrical Editorial Imagery Column */}
          <div className="lg:col-span-6 relative">
            <ParallaxFrame offset={24} className="rounded-2xl">
              <ImageMaskReveal
                src={IMAGES.chefFlames}
                alt="Chef cooking over an open wood-fired hearth at Kalsang Restaurant & Cafe"
                fallbackTitle="Born From Fire"
                className="aspect-[4/5] w-full rounded-2xl border border-[#322E27]/70"
              />
            </ParallaxFrame>

            {/* Overlapping Secondary Detail Card */}
            <RevealUp
              delay={0.25}
              className="hidden sm:block absolute -bottom-10 -right-6 lg:-right-10 w-52 md:w-60 rounded-xl overflow-hidden border border-[#322E27] shadow-[0_24px_60px_rgba(0,0,0,0.75)] bg-[#1E1C18]"
            >
              <ImageMaskReveal
                src={IMAGES.gourmetPlate}
                alt="Precision culinary plating over dark stoneware"
                fallbackTitle="Crafted With Passion"
                className="aspect-[4/3]"
                delay={0.35}
              />
              <div className="p-3.5 border-t border-[#322E27]/80">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D76B32]">
                  The Hearth Ethos
                </p>
                <p className="text-xs text-[#C8BFA8] mt-1 leading-snug">
                  Zero gas burners. Only seasoned oak, tamarind &amp; living ember.
                </p>
              </div>
            </RevealUp>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-6 lg:pl-6">
            <RevealUp>
              <SectionEyebrow number="01" label="Our Story" />
            </RevealUp>

            <h2 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06] text-[#F3EBDD]">
              <MaskedHeading delay={0.05}>Born From Fire.</MaskedHeading>
              <MaskedHeading delay={0.16} className="italic text-[#D76B32]">
                Crafted With Passion.
              </MaskedHeading>
            </h2>

            <RevealUp delay={0.22}>
              <p className="mt-8 text-base sm:text-lg text-[#C8BFA8] leading-relaxed font-light">
                At <span className="text-[#F3EBDD] font-normal">Kalsang Restaurant &amp; Cafe</span>, fire is not
                merely a heat source—it is our oldest ingredient. Inspired by ancestral Indian clay
                ovens and coastal open-pit roasting, every dish begins with hand-split hardwood
                burned down to quiet, glowing coals.
              </p>
            </RevealUp>

            <RevealUp delay={0.3}>
              <p className="mt-5 text-base text-[#8F8776] leading-relaxed font-light">
                Whole spices are tempered tableside in cast iron, foraged heirloom produce meets
                mineral smoke, and artisanal lentils simmer for twenty-four hours atop dying
                embers. The result is vegetarian cuisine that feels primal yet deeply refined.
              </p>
            </RevealUp>

            {/* Animated Culinary Metrics */}
            <div className="mt-12 pt-8 border-t border-[#322E27] grid grid-cols-3 gap-4 sm:gap-8">
              {STORY_STATS.map((stat, idx) => (
                <RevealUp key={stat.label} delay={0.35 + idx * 0.08}>
                  <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F3EBDD]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#8F8776] leading-snug">
                    {stat.label}
                  </p>
                </RevealUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
