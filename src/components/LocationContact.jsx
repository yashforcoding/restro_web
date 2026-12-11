import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, Copy, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DEMO_LOCATION } from '../data/restaurantData';
import { MaskedHeading, RevealUp, SectionEyebrow } from './MotionPrimitives';

export default function LocationContact() {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCopyAddress = () => {
    const full = `${DEMO_LOCATION.addressLine1}, ${DEMO_LOCATION.addressLine2}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const whatsappHref = `https://wa.me/${DEMO_LOCATION.whatsappNumber}?text=${encodeURIComponent(
    'Hello Kalsang Restaurant & Cafe (Portfolio Demo Inquiry) — I would love to inquire about a table.'
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#141310] border-t border-[#322E27]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Contact & Hours Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <RevealUp>
                <SectionEyebrow number="09" label="Visit & Contact" />
              </RevealUp>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-light text-[#F3EBDD]">
                <MaskedHeading>Find The Hearth</MaskedHeading>
              </h2>
              <RevealUp delay={0.12}>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#8F8776]">
                  All contact details below are fictional demo placeholders
                </p>
              </RevealUp>

              <div className="mt-9 space-y-6">
                <RevealUp delay={0.16} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1E1C18] border border-[#322E27] flex items-center justify-center shrink-0 text-[#D76B32]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8F8776]">
                      Address (Fictional Demo)
                    </h3>
                    <p className="mt-1 text-base text-[#F3EBDD]">{DEMO_LOCATION.addressLine1}</p>
                    <p className="text-sm text-[#C8BFA8]">{DEMO_LOCATION.addressLine2}</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#D76B32] hover:text-[#E68550] transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Demo Address Copied' : 'Copy Demo Address'}</span>
                    </button>
                  </div>
                </RevealUp>

                <RevealUp delay={0.22} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1E1C18] border border-[#322E27] flex items-center justify-center shrink-0 text-[#D76B32]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8F8776]">
                      Opening Hours
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {DEMO_LOCATION.hours.map((row) => (
                        <li key={row.days} className="flex justify-between gap-4 text-[#C8BFA8]">
                          <span className="text-[#F3EBDD]">{row.days}</span>
                          <span className="text-right">{row.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealUp>

                <RevealUp delay={0.28} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1E1C18] border border-[#322E27] flex items-center justify-center shrink-0 text-[#D76B32]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8F8776]">
                      Concierge Desk (Placeholder)
                    </h3>
                    <a
                      href={DEMO_LOCATION.phoneHref}
                      className="mt-1 block text-base text-[#F3EBDD] hover:text-[#D76B32] transition-colors"
                    >
                      {DEMO_LOCATION.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${DEMO_LOCATION.email}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#C8BFA8] hover:text-[#D76B32] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{DEMO_LOCATION.email}</span>
                    </a>
                  </div>
                </RevealUp>
              </div>
            </div>

            {/* Social Media Links */}
            <RevealUp delay={0.34} className="mt-10 pt-6 border-t border-[#322E27] flex items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F8776]">
                Follow Demo Brand
              </span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Kalsang Restaurant & Cafe on Instagram (External)"
                className="w-10 h-10 rounded-full border border-[#322E27] hover:border-[#D76B32] flex items-center justify-center text-[#F3EBDD] hover:text-[#D76B32] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Concierge Placeholder"
                className="w-10 h-10 rounded-full border border-[#322E27] hover:border-[#D76B32] flex items-center justify-center text-[#F3EBDD] hover:text-[#D76B32] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </RevealUp>
          </div>

          {/* Stylized Google Maps Embed Placeholder */}
          <div className="lg:col-span-7">
            <RevealUp delay={0.18} className="h-full min-h-[380px]">
              <div className="relative h-full w-full rounded-3xl overflow-hidden border border-[#322E27] bg-[#1A1814] flex flex-col justify-between p-6 sm:p-8">
                {/* Architectural Grid Map Graphic */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #322E27 1px, transparent 1px), linear-gradient(to bottom, #322E27 1px, transparent 1px)',
                    backgroundSize: '42px 42px'
                  }}
                />
                {/* Stylized Diagonal Avenue Lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 500"
                  className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                >
                  <path
                    d="M -40 420 Q 260 280 840 120"
                    fill="none"
                    stroke="#6E7358"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 140 -20 Q 340 240 620 540"
                    fill="none"
                    stroke="#322E27"
                    strokeWidth="4"
                  />
                  <circle cx="400" cy="245" r="95" fill="none" stroke="#D76B32" strokeOpacity="0.25" strokeDasharray="6 6" />
                </svg>

                {/* Top Placeholder Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#141310]/85 border border-[#322E27] font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8BFA8]">
                    Interactive Map Placeholder &bull; Demo Location
                  </span>
                  <span className="font-mono text-[11px] text-[#8F8776]">12.9716° N, 77.6412° E</span>
                </div>

                {/* Center Pulsing Restaurant Pin */}
                <div className="relative z-10 my-12 flex flex-col items-center text-center">
                  <div className="relative flex items-center justify-center">
                    {!prefersReduced && (
                      <motion.span
                        animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute w-14 h-14 rounded-full bg-[#D76B32]/40"
                      />
                    )}
                    <div className="w-12 h-12 rounded-full bg-[#D76B32] text-[#141310] flex items-center justify-center shadow-[0_0_30px_rgba(215,107,50,0.6)]">
                      <MapPin className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-4 px-5 py-3 rounded-2xl bg-[#141310]/90 backdrop-blur-md border border-[#322E27]">
                    <p className="font-serif text-xl text-[#F3EBDD]">Kalsang Restaurant &amp; Cafe</p>
                    <p className="text-xs text-[#C8BFA8] mt-0.5">
                      42 Charcoal Lane, Indiranagar (Fictional Address)
                    </p>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#322E27]/80 pt-5">
                  <span className="text-xs text-[#8F8776]">
                    Valet Courtyard &bull; Private Arrival (Demo)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="px-4 py-2 rounded-full border border-[#D76B32]/60 text-xs uppercase tracking-[0.18em] text-[#D76B32] hover:bg-[#D76B32] hover:text-[#141310] transition-colors"
                  >
                    {copied ? 'Copied Coordinates' : 'Copy Location Details'}
                  </button>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Concierge Button */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat via WhatsApp Concierge (Demo)"
        initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.45 }}
        whileHover={prefersReduced ? undefined : { scale: 1.06 }}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1E1C18]/95 backdrop-blur-lg border border-[#D76B32]/50 text-[#F3EBDD] shadow-[0_12px_35px_rgba(0,0,0,0.65)] hover:border-[#D76B32] transition-colors"
      >
        <span className="w-2 h-2 rounded-full bg-[#6E7358] animate-pulse" aria-hidden="true" />
        <MessageCircle className="w-4 h-4 text-[#D76B32]" />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.16em]">Concierge</span>
      </motion.a>
    </section>
  );
}
