import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CakeSlice,
  Expand,
  Flame,
  Leaf,
  Sparkles,
  Sprout,
  UtensilsCrossed,
  Wine,
  X
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import {
  EDITORIAL_EASE,
  EditorialImage,
  MaskedHeading,
  RevealUp,
  SectionEyebrow
} from './MotionPrimitives';

const DIET_BADGE_COLORS = {
  Veg: 'border-[#6E7358]/55 text-[#8F9574] bg-[#6E7358]/15',
  Vegan: 'border-[#8F9574]/60 text-[#A7AF8A] bg-[#6E7358]/20',
  Signature: 'border-[#D76B32]/50 text-[#E68550] bg-[#D76B32]/12',
  'Zero-Proof': 'border-[#6E7358]/55 text-[#8F9574] bg-[#6E7358]/15'
};

const CATEGORY_ICONS = {
  starters: Sprout,
  mains: Flame,
  desserts: CakeSlice,
  beverages: Wine
};

const DIETARY_FILTERS = ['All', 'Veg', 'Vegan'];

export default function InteractiveMenu() {
  const [activeTab, setActiveTab] = useState('starters');
  const [dietFilter, setDietFilter] = useState('All');
  const [selectedDish, setSelectedDish] = useState(null);
  const prefersReduced = useReducedMotion();

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeTab);
  const rawItems = MENU_ITEMS[activeTab] || [];
  const items =
    activeTab === 'beverages' || dietFilter === 'All'
      ? rawItems
      : rawItems.filter((item) => item.diet === dietFilter);

  useEffect(() => {
    if (!selectedDish) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedDish]);

  const scrollToReserve = (e) => {
    setSelectedDish(null);
    const el = document.querySelector('#reserve');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-[#141310] overflow-hidden">
      {/* Subtle Ambient Glow Behind Menu Bar */}
      <div
        aria-hidden="true"
        className="absolute top-40 left-1/2 -translate-x-1/2 w-[44rem] h-56 rounded-full bg-[#D76B32]/10 blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <RevealUp>
            <SectionEyebrow number="03" label="100% Pure Vegetarian Menu" align="center" />
          </RevealUp>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EBDD]">
            <MaskedHeading>Curated By The Hearth</MaskedHeading>
          </h2>
          <RevealUp delay={0.15}>
            <p className="mt-4 text-sm sm:text-base text-[#C8BFA8] font-light leading-relaxed">
              Every plate is 100% vegetarian &amp; plant-forward, crafted from heirloom produce and
              wood-fired technique. Select any dish to inspect tasting notes. (Fictional INR demo)
            </p>
          </RevealUp>
        </div>

        {/* Visual Editorial Category Menu Bar */}
        <RevealUp delay={0.18} className="mt-12">
          <div className="max-w-4xl mx-auto rounded-3xl sm:rounded-full p-2 bg-[#1A1814]/90 backdrop-blur-xl border border-[#322E27] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeTab === category.id;
                const Icon = CATEGORY_ICONS[category.id] || UtensilsCrossed;
                const itemCount = (MENU_ITEMS[category.id] || []).length;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(category.id);
                      if (category.id === 'beverages') setDietFilter('All');
                    }}
                    className={`group relative flex items-center gap-3 px-3 sm:px-4 py-2.5 rounded-2xl sm:rounded-full text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D76B32] ${
                      isActive ? 'text-[#141310]' : 'text-[#C8BFA8] hover:text-[#F3EBDD]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menuCategoryPill"
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 30
                        }}
                        className="absolute inset-0 rounded-2xl sm:rounded-full bg-gradient-to-r from-[#D76B32] via-[#E68550] to-[#D76B32] shadow-[0_8px_28px_rgba(215,107,50,0.42)]"
                      />
                    )}
                    {!isActive && (
                      <span className="absolute inset-0 rounded-2xl sm:rounded-full border border-transparent group-hover:border-[#322E27] group-hover:bg-[#24211C]/70 transition-colors" />
                    )}

                    {/* Circular Dish Thumbnail Preview */}
                    <div
                      className={`relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                        isActive
                          ? 'border-[#141310]/40 shadow-sm'
                          : 'border-[#322E27] group-hover:border-[#D76B32]/50'
                      }`}
                    >
                      <EditorialImage
                        src={category.previewImage}
                        alt={category.label}
                        fallbackTitle={category.label}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Label, Icon & Count */}
                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#141310]' : 'text-[#D76B32]'
                          }`}
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] truncate">
                          {category.label}
                        </span>
                      </div>
                      <span
                        className={`block font-mono text-[10px] tracking-[0.16em] mt-0.5 ${
                          isActive ? 'text-[#141310]/80 font-medium' : 'text-[#8F8776]'
                        }`}
                      >
                        0{itemCount} Creations
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealUp>

        {/* Sub-Bar: Active Category Note & Dietary Filter */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-note`}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="flex items-center gap-2 text-xs font-serif italic text-[#C8BFA8] tracking-wide"
            >
              <Leaf className="w-3.5 h-3.5 text-[#8F9574]" />
              <span>{activeCategoryMeta?.note}</span>
            </motion.div>
          </AnimatePresence>

          {activeTab !== 'beverages' ? (
            <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#1A1814] border border-[#322E27]">
              {DIETARY_FILTERS.map((filter) => {
                const selected = dietFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setDietFilter(filter)}
                    className={`relative px-3.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] transition-colors ${
                      selected ? 'text-[#141310] font-semibold' : 'text-[#8F8776] hover:text-[#F3EBDD]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="dietFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#8F9574]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#6E7358]/40 bg-[#6E7358]/10 text-[10px] font-mono uppercase tracking-[0.18em] text-[#8F9574]">
              <Sparkles className="w-3 h-3" />
              Botanical &amp; Zero-Proof Pairings
            </span>
          )}
        </div>

        {/* Animated Menu Grid with Dish Imagery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${dietFilter}`}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6"
          >
            {items.map((item, idx) => (
              <motion.button
                key={item.name}
                type="button"
                onClick={() => setSelectedDish(item)}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.48,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: EDITORIAL_EASE
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group relative text-left rounded-2xl p-4 sm:p-5 bg-[#1A1814] border border-[#322E27]/80 hover:border-[#D76B32]/60 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.28)] hover:shadow-[0_18px_45px_rgba(215,107,50,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D76B32]"
              >
                <div className="flex flex-col sm:flex-row gap-5 items-stretch">
                  {/* Animated Dish Image Frame */}
                  <div className="relative w-full sm:w-40 md:w-44 aspect-[16/10] sm:aspect-[4/5] shrink-0 rounded-xl overflow-hidden bg-[#141310] border border-[#322E27]/70">
                    <motion.div
                      initial={
                        prefersReduced
                          ? false
                          : { clipPath: 'inset(12% 0% 12% 0%)', scale: 1.12 }
                      }
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: prefersReduced ? 0 : idx * 0.06 + 0.08,
                        ease: EDITORIAL_EASE
                      }}
                      className="w-full h-full"
                    >
                      <EditorialImage
                        src={item.image}
                        alt={item.alt || item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.09] group-hover:rotate-[0.6deg]"
                      />
                    </motion.div>

                    {/* Subtle Gradient & Expand Micro-Interaction */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#141310]/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-[#141310]/75 backdrop-blur-md border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] opacity-80 sm:opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                      <Expand className="w-3.5 h-3.5 text-[#D76B32]" />
                    </span>
                  </div>

                  {/* Dish Content */}
                  <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] uppercase tracking-[0.16em] ${
                              DIET_BADGE_COLORS[item.diet] || 'border-[#322E27] text-[#C8BFA8]'
                            }`}
                          >
                            {item.diet === 'Veg' || item.diet === 'Vegan' || item.diet === 'Zero-Proof' ? (
                              <Leaf className="w-2.5 h-2.5" />
                            ) : (
                              <Flame className="w-2.5 h-2.5" />
                            )}
                            {item.diet}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#8F8776]">
                            <Sparkles className="w-2.5 h-2.5 text-[#D76B32]/70" />
                            {item.heat}
                          </span>
                        </div>

                        <span className="font-mono text-base sm:text-lg text-[#D76B32] font-medium shrink-0">
                          {item.price}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl sm:text-[1.6rem] text-[#F3EBDD] group-hover:text-[#D76B32] transition-colors leading-snug">
                        {item.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#C8BFA8]/85 font-light leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-dashed border-[#322E27] flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#8F8776] group-hover:text-[#F3EBDD] transition-colors">
                      <span>Inspect Dish</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D76B32] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dish Quick-Preview Lightbox */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedDish.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-50 bg-[#141310]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-[#1A1814] border border-[#322E27] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                aria-label="Close dish preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#141310]/80 backdrop-blur-md border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] hover:border-[#D76B32] hover:text-[#D76B32] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141310]">
                <motion.div
                  initial={prefersReduced ? false : { scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
                  className="w-full h-full"
                >
                  <EditorialImage
                    src={selectedDish.image}
                    alt={selectedDish.alt || selectedDish.name}
                    fallbackTitle={selectedDish.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1814] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-8 -mt-6 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-[10px] uppercase tracking-[0.16em] ${
                        DIET_BADGE_COLORS[selectedDish.diet] || 'border-[#322E27] text-[#C8BFA8]'
                      }`}
                    >
                      <Leaf className="w-2.5 h-2.5" />
                      {selectedDish.diet}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F8776]">
                      Profile: {selectedDish.heat}
                    </span>
                  </div>
                  <span className="font-mono text-xl text-[#D76B32] font-semibold">
                    {selectedDish.price}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl sm:text-4xl text-[#F3EBDD]">
                  {selectedDish.name}
                </h3>

                <p className="mt-3 text-base text-[#C8BFA8] font-light leading-relaxed">
                  {selectedDish.description}
                </p>

                <div className="mt-7 pt-5 border-t border-[#322E27] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#8F8776]">
                    100% Vegetarian &bull; Prepared over seasoned oak &amp; tamarind embers
                  </span>
                  <a
                    href="#reserve"
                    onClick={scrollToReserve}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D76B32] hover:bg-[#E68550] text-[#141310] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                  >
                    <span>Reserve a Table</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
