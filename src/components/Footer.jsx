import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame, Instagram } from 'lucide-react';
import { DEMO_LOCATION, NAV_LINKS } from '../data/restaurantData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#0E0D0B] border-t border-[#322E27] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-[#322E27]/80">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#D76B32]/60 bg-[#1A1814] flex items-center justify-center">
                <Flame className="w-4 h-4 text-[#D76B32]" />
              </div>
              <div>
                <span className="font-serif text-xl tracking-[0.1em] uppercase text-[#F3EBDD]">
                  Kalsang Restaurant &amp; Cafe
                </span>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8F8776]">
                  Where Fire Meets Flavour
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-[#8F8776] font-light leading-relaxed max-w-sm">
              A fictional luxury wood-fired restaurant brand created as an editorial web design
              and motion portfolio showcase.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#322E27] hover:border-[#D76B32] text-xs uppercase tracking-[0.18em] text-[#C8BFA8] hover:text-[#D76B32] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@kalsangcafe.demo</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D76B32] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#C8BFA8] hover:text-[#F3EBDD] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D76B32] mb-4">
              Hours &amp; Location
            </h3>
            <p className="text-sm text-[#F3EBDD]">{DEMO_LOCATION.addressLine1}</p>
            <p className="text-xs text-[#8F8776] mt-0.5">{DEMO_LOCATION.addressLine2}</p>
            <p className="text-sm text-[#C8BFA8] mt-3">{DEMO_LOCATION.phoneDisplay}</p>

            <ul className="mt-4 space-y-1 text-xs text-[#8F8776]">
              {DEMO_LOCATION.hours.map((h) => (
                <li key={h.days}>
                  <span className="text-[#C8BFA8]">{h.days}:</span> {h.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Demo */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D76B32] mb-4">
              Seasonal Dispatch
            </h3>
            <p className="text-xs text-[#8F8776] leading-relaxed mb-4">
              Receive seasonal tasting announcements. (Demo UI — no email list is connected.)
            </p>

            {subscribed ? (
              <div className="rounded-xl border border-[#6E7358]/60 bg-[#1A1814] p-4 flex items-start gap-2.5 text-xs text-[#C8BFA8]">
                <CheckCircle2 className="w-4 h-4 text-[#8F9574] shrink-0 mt-0.5" />
                <span>
                  Demo subscription preview recorded locally. No email was sent.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div className="flex items-center rounded-full bg-[#1A1814] border border-[#322E27] focus-within:border-[#D76B32] p-1.5 transition-colors">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for demo newsletter
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="guest@example.com"
                    className="flex-1 bg-transparent px-3 py-1.5 text-xs text-[#F3EBDD] placeholder-[#8F8776] focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to demo newsletter"
                    className="w-8 h-8 rounded-full bg-[#D76B32] hover:bg-[#E68550] text-[#141310] flex items-center justify-center transition-colors shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-[#E68550]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Portfolio Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8F8776]">
          <p>
            &copy; {new Date().getFullYear()} Kalsang Restaurant &amp; Cafe. Fictional Luxury Dining Portfolio
            Concept.
          </p>
          <p className="text-center sm:text-right">
            Crafted as a fictional design showcase &bull; No real-world commercial affiliation.
          </p>
        </div>
      </div>
    </footer>
  );
}
