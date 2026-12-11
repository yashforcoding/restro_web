import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Flame, Leaf, Menu, Sparkles, X } from 'lucide-react';
import { NAV_LINKS } from '../data/restaurantData';
import { EDITORIAL_EASE, MagneticButton } from './MotionPrimitives';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [hoveredHref, setHoveredHref] = useState(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Update active nav link based on viewport scroll position
      const offset = 180;
      let current = '#home';
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = link.href;
          }
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    setMobileOpen(false);
    setActiveHref(href);
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const indicatorTarget = hoveredHref || activeHref;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#141310]/88 backdrop-blur-xl border-b border-[#322E27]/70 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#141310]/85 via-[#141310]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D76B32] rounded-sm shrink-0"
            aria-label="Kalsang Restaurant & Cafe Home"
          >
            <div className="relative w-10 h-10 rounded-full border border-[#D76B32]/60 bg-gradient-to-br from-[#24211C] to-[#141310] flex items-center justify-center transition-all duration-300 group-hover:border-[#D76B32] group-hover:shadow-[0_0_20px_rgba(215,107,50,0.35)]">
              <Flame className="w-4 h-4 text-[#D76B32] transition-transform duration-300 group-hover:scale-110" />
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#141310] border border-[#6E7358] flex items-center justify-center"
              >
                <Leaf className="w-2 h-2 text-[#8F9574]" />
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg tracking-[0.1em] uppercase text-[#F3EBDD] leading-none">
                Kalsang Restaurant &amp; Cafe
              </span>
              <span className="text-[9px] uppercase tracking-[0.24em] text-[#8F8776] mt-1 hidden sm:block">
                Pure Veg Fire Kitchen
              </span>
            </div>
          </a>

          {/* Elevated Glassmorphic Navigation Pill Bar */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#1A1814]/80 backdrop-blur-xl border border-[#322E27]/85 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          >
            {NAV_LINKS.map((link) => {
              const isHighlighted = indicatorTarget === link.href;
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isHighlighted
                      ? 'text-[#F3EBDD] font-medium'
                      : 'text-[#C8BFA8]/80 hover:text-[#F3EBDD]'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbarPillGlow"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D76B32]/25 via-[#D76B32]/15 to-[#6E7358]/20 border border-[#D76B32]/45 shadow-[0_0_18px_rgba(215,107,50,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#D76B32] shadow-[0_0_8px_#D76B32]"
                      />
                    )}
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Reserve CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              as="a"
              href="#reserve"
              onClick={(e) => handleLinkClick(e, '#reserve')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D76B32] to-[#E68550] hover:from-[#E68550] hover:to-[#D76B32] text-[#141310] text-xs font-semibold uppercase tracking-[0.18em] transition-all shadow-[0_0_28px_rgba(215,107,50,0.35)]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reserve a Table</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#322E27] bg-[#1E1C18]/90 text-[#F3EBDD] hover:border-[#D76B32] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            animate={
              prefersReduced ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            }
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 bg-[#141310]/98 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-6 sm:px-10 lg:hidden overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D76B32]/15 blur-[100px] pointer-events-none"
            />
            <nav aria-label="Mobile Navigation" className="relative z-10 flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={prefersReduced ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx + 0.1, duration: 0.45, ease: EDITORIAL_EASE }}
                  className="group flex items-baseline justify-between border-b border-[#322E27]/60 pb-4"
                >
                  <span
                    className={`font-serif text-3xl sm:text-4xl transition-colors ${
                      activeHref === link.href
                        ? 'text-[#D76B32] italic'
                        : 'text-[#F3EBDD] group-hover:text-[#D76B32]'
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-[#8F8776] group-hover:text-[#D76B32]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8F9574]">
                <Leaf className="w-3.5 h-3.5" />
                <span>100% Pure Vegetarian Kitchen</span>
              </div>
              <a
                href="#reserve"
                onClick={(e) => handleLinkClick(e, '#reserve')}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-gradient-to-r from-[#D76B32] to-[#E68550] text-[#141310] text-xs font-semibold uppercase tracking-[0.2em]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reserve a Table</span>
              </a>
              <p className="text-center text-[11px] uppercase tracking-[0.2em] text-[#8F8776]">
                Fictional Luxury Dining Portfolio Demo
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
