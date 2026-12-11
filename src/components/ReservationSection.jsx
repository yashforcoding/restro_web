import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Mail,
  Phone,
  Users
} from 'lucide-react';
import { createReservation } from '../api/reservationsApi';
import {
  EDITORIAL_EASE,
  MagneticButton,
  MaskedHeading,
  RevealUp,
  SectionEyebrow
} from './MotionPrimitives';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '19:30',
  guests: '2',
  requests: ''
};

const TIME_SLOTS = ['12:30', '13:30', '18:30', '19:30', '20:30', '21:30', '22:15'];

export default function ReservationSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [savedReservation, setSavedReservation] = useState(null);
  const prefersReduced = useReducedMotion();

  const minDate = new Date().toISOString().split('T')[0];

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter a guest name (at least 2 characters).';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid 8–15 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.date) {
      next.date = 'Please select a preferred evening or lunch date.';
    } else if (form.date < minDate) {
      next.date = 'Reservation date cannot be in the past.';
    }
    if (!form.time) {
      next.time = 'Please select a seating time.';
    }
    const guestCount = Number(form.guests);
    if (!guestCount || guestCount < 1 || guestCount > 12) {
      next.guests = 'Party size must be between 1 and 12 guests.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');

    try {
      const data = await createReservation({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        date: form.date,
        time: form.time,
        guests: Number(form.guests),
        requests: form.requests.trim()
      });
      setSavedReservation(data.reservation);
      setForm(INITIAL_FORM);
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      }
      setServerError(err.message || 'Unable to submit reservation right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reserve"
      className="relative py-24 sm:py-32 bg-[#181612] border-t border-[#322E27]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-5">
            <RevealUp>
              <SectionEyebrow number="08" label="Reservations" />
            </RevealUp>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EBDD] leading-[1.05]">
              <MaskedHeading>Reserve Your</MaskedHeading>
              <MaskedHeading delay={0.1} className="italic text-[#D76B32]">
                Evening By Fire
              </MaskedHeading>
            </h2>

            <RevealUp delay={0.18}>
              <p className="mt-6 text-base text-[#C8BFA8] font-light leading-relaxed">
                Select your preferred seating at the main dining room or open-hearth counter.
                Parties of six or more are welcome to request our private olive-velvet salon.
              </p>
            </RevealUp>

            <RevealUp delay={0.26}>
              <div className="mt-8 rounded-2xl border border-[#D76B32]/35 bg-[#141310] p-5 flex items-start gap-3.5">
                <Info className="w-5 h-5 text-[#D76B32] shrink-0 mt-0.5" />
                <div className="text-xs text-[#C8BFA8] leading-relaxed">
                  <span className="text-[#F3EBDD] font-semibold uppercase tracking-[0.14em] block mb-1">
                    Instant Request &amp; Table Confirmation
                  </span>
                  Every booking receives a unique reference code and is queued for our host team to
                  confirm seating inside the restaurant management portal.
                </div>
              </div>
            </RevealUp>
          </div>

          {/* Interactive Form / Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#141310] border border-[#322E27] p-6 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <AnimatePresence mode="wait">
                {savedReservation ? (
                  <motion.div
                    key="reservation-saved"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="py-6"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#6E7358]/20 border border-[#6E7358] flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-7 h-7 text-[#8F9574]" />
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D76B32]">
                      Reservation Saved &bull; Ref {savedReservation.bookingCode}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#F3EBDD]">
                      Thank You, {savedReservation.name}
                    </h3>
                    <p className="mt-3 text-sm text-[#C8BFA8] font-light leading-relaxed max-w-xl">
                      Your table request has been recorded in our reservation ledger with status{' '}
                      <span className="text-[#D76B32] font-medium uppercase tracking-wider text-xs">
                        {savedReservation.status}
                      </span>
                      . Our concierge team will confirm your seating shortly.
                    </p>

                    <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#1A1814] border border-[#322E27] p-5 text-sm">
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                          Booking Reference
                        </dt>
                        <dd className="text-[#D76B32] font-mono mt-1">
                          {savedReservation.bookingCode}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                          Guest Name
                        </dt>
                        <dd className="text-[#F3EBDD] mt-1">{savedReservation.name}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                          Contact Phone
                        </dt>
                        <dd className="text-[#F3EBDD] mt-1">{savedReservation.phone}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                          Email Address
                        </dt>
                        <dd className="text-[#F3EBDD] mt-1 break-all">{savedReservation.email}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                          Date &amp; Seating
                        </dt>
                        <dd className="text-[#F3EBDD] mt-1">
                          {savedReservation.date} at {savedReservation.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                          Party Size
                        </dt>
                        <dd className="text-[#F3EBDD] mt-1">
                          {savedReservation.guests}{' '}
                          {Number(savedReservation.guests) === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                      {savedReservation.requests && (
                        <div className="sm:col-span-2 pt-2 border-t border-[#322E27]">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F8776]">
                            Special Requests
                          </dt>
                          <dd className="text-[#C8BFA8] mt-1">{savedReservation.requests}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <button
                        type="button"
                        onClick={() => setSavedReservation(null)}
                        className="px-6 py-3 rounded-full border border-[#D76B32] text-[#D76B32] hover:bg-[#D76B32] hover:text-[#141310] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                      >
                        Make Another Reservation
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="reservation-form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {serverError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#D76B32]/60 bg-[#D76B32]/12 px-4 py-3 flex items-start gap-3 text-xs text-[#F3EBDD]"
                      >
                        <AlertCircle className="w-4 h-4 text-[#D76B32] shrink-0 mt-0.5" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Customer Name */}
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="res-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Ananya Sharma"
                          aria-invalid={Boolean(errors.name)}
                          className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] px-4 py-3.5 text-sm text-[#F3EBDD] placeholder-[#8F8776]/60 focus:outline-none transition-colors"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-[#E68550]" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#8F8776] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="res-phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98000 00000"
                            aria-invalid={Boolean(errors.phone)}
                            className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] pl-10 pr-4 py-3.5 text-sm text-[#F3EBDD] placeholder-[#8F8776]/60 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-[#E68550]" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="res-email"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#8F8776] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="res-email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="ananya@example.com"
                            aria-invalid={Boolean(errors.email)}
                            className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] pl-10 pr-4 py-3.5 text-sm text-[#F3EBDD] placeholder-[#8F8776]/60 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#E68550]" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Date */}
                      <div>
                        <label
                          htmlFor="res-date"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Preferred Date *
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#8F8776] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="res-date"
                            name="date"
                            type="date"
                            min={minDate}
                            value={form.date}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.date)}
                            className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] pl-10 pr-4 py-3.5 text-sm text-[#F3EBDD] focus:outline-none transition-colors [color-scheme:dark]"
                          />
                        </div>
                        {errors.date && (
                          <p className="mt-1.5 text-xs text-[#E68550]" role="alert">
                            {errors.date}
                          </p>
                        )}
                      </div>

                      {/* Time */}
                      <div>
                        <label
                          htmlFor="res-time"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Seating Time *
                        </label>
                        <div className="relative">
                          <Clock className="w-4 h-4 text-[#8F8776] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            id="res-time"
                            name="time"
                            value={form.time}
                            onChange={handleChange}
                            className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] pl-10 pr-4 py-3.5 text-sm text-[#F3EBDD] focus:outline-none transition-colors"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot} hrs
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Guests */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="res-guests"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Number of Guests *
                        </label>
                        <div className="relative">
                          <Users className="w-4 h-4 text-[#8F8776] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            id="res-guests"
                            name="guests"
                            value={form.guests}
                            onChange={handleChange}
                            className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] pl-10 pr-4 py-3.5 text-sm text-[#F3EBDD] focus:outline-none transition-colors"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((count) => (
                              <option key={count} value={count}>
                                {count} {count === 1 ? 'Guest' : 'Guests'}
                                {count >= 8 ? ' (Private Salon Eligible)' : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.guests && (
                          <p className="mt-1.5 text-xs text-[#E68550]" role="alert">
                            {errors.guests}
                          </p>
                        )}
                      </div>

                      {/* Special Requests */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="res-requests"
                          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFA8] mb-2"
                        >
                          Dietary Notes or Occasion (Optional)
                        </label>
                        <textarea
                          id="res-requests"
                          name="requests"
                          rows={3}
                          value={form.requests}
                          onChange={handleChange}
                          placeholder="Allergies, anniversary table preference, or Chef's Hearth Counter request..."
                          className="w-full rounded-xl bg-[#1A1814] border border-[#322E27] focus:border-[#D76B32] px-4 py-3 text-sm text-[#F3EBDD] placeholder-[#8F8776]/60 focus:outline-none transition-colors resize-none"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span className="text-xs text-[#8F8776]">
                        Instant request submission &bull; Confirmed by host team
                      </span>
                      <MagneticButton
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#D76B32] hover:bg-[#E68550] disabled:opacity-60 disabled:cursor-not-allowed text-[#141310] text-xs font-semibold uppercase tracking-[0.22em] transition-colors shadow-[0_10px_30px_rgba(215,107,50,0.3)]"
                      >
                        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>{submitting ? 'Submitting...' : 'Request Table Reservation'}</span>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
