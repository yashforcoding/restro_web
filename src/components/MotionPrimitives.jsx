import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Top viewport scroll progress hairline in warm burnt orange.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D76B32] via-[#E68550] to-[#F3EBDD] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Subtle ambient cursor follower on desktop pointers.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target && target.closest) {
        const interactive = target.closest(
          'a, button, input, select, textarea, [role="button"]'
        );
        setIsPointer(Boolean(interactive));
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced, cursorX, cursorY]);

  if (prefersReduced || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[60] pointer-events-none hidden lg:block -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ x: smoothX, y: smoothY }}
    >
      <motion.div
        animate={{
          width: isPointer ? 44 : 18,
          height: isPointer ? 44 : 18,
          borderColor: isPointer ? '#D76B32' : 'rgba(243, 235, 221, 0.55)',
          backgroundColor: isPointer ? 'rgba(215, 107, 50, 0.16)' : 'transparent'
        }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        className="rounded-full border backdrop-blur-[1px]"
      />
    </motion.div>
  );
}

/**
 * Staggered scroll-triggered fade-up reveal.
 */
export function RevealUp({
  children,
  delay = 0,
  duration = 0.75,
  y = 28,
  className = ''
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Line-by-line editorial mask text reveal.
 */
export function MaskedHeading({ children, delay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Image with graceful fallback when offline or blocked.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle = 'Kalsang Restaurant & Cafe'
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#24211C] via-[#181612] to-[#141310] ${className}`}
      >
        <div className="w-10 h-10 rounded-full border border-[#D76B32]/40 flex items-center justify-center mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D76B32]" />
        </div>
        <span className="font-serif italic text-lg text-[#F3EBDD]/80">{fallbackTitle}</span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#8F8776] mt-1">
          Culinary Photography
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/**
 * Image reveal with curtain mask and subtle inner scale settle.
 */
export function ImageMaskReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  priority = false,
  fallbackTitle
}) {
  const prefersReduced = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#1E1C18] ${className}`}>
      <motion.div
        initial={prefersReduced ? false : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.3 }}
        whileInView={prefersReduced ? {} : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 1.05, delay, ease: EDITORIAL_EASE }}
        className="w-full h-full"
      >
        {failed ? (
          <EditorialImage
            src={src}
            alt={alt}
            fallbackTitle={fallbackTitle}
            className={imgClassName}
          />
        ) : (
          <motion.img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setFailed(true)}
            initial={prefersReduced ? false : { scale: 1.12 }}
            whileInView={prefersReduced ? {} : { scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 1.25, delay, ease: EDITORIAL_EASE }}
            className={`w-full h-full object-cover ${imgClassName}`}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Parallax container tied to scroll position.
 */
export function ParallaxFrame({ children, offset = 40, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={prefersReduced ? undefined : { y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Magnetic CTA button / anchor with subtle pointer attraction.
 */
export function MagneticButton({
  children,
  className = '',
  as = 'button',
  href,
  onClick,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.22);
    y.set(relY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Animated numeric counter triggered once in viewport.
 */
export function AnimatedCounter({ value, suffix = '', duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    let frameId;
    const startTime = performance.now();
    const totalMs = duration * 1000;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / totalMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, duration, prefersReduced]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * Editorial section eyebrow tag.
 */
export function SectionEyebrow({ number, label, align = 'left' }) {
  return (
    <div
      className={`flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#D76B32] font-mono ${
        align === 'center' ? 'justify-center' : ''
      }`}
    >
      {number && <span className="text-[#8F8776]">{number}</span>}
      <span className="h-[1px] w-7 bg-[#D76B32]/70" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
