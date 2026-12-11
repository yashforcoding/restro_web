# Ember & Spice — *Where Fire Meets Flavour*

A cinematic, editorial-style luxury restaurant website built as a fictional portfolio showcase using **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

> **Portfolio Disclaimer:** Ember & Spice is a fictional luxury restaurant brand. All addresses, phone numbers, testimonials, menu pricing, and reservation/newsletter interactions are fictional demo data with no live backend connected.

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (Custom charcoal `#141310`, burnt orange `#D76B32`, cream `#F3EBDD`, and muted olive `#6E7358` design tokens)
- **Framer Motion** (`useScroll`, `useTransform`, `AnimatePresence`, `MotionConfig reducedMotion="user"`, shared `layoutId` tabs, curtain masks, and magnetic buttons)
- **Lucide React** icons

## Sections Implemented

1. **Navigation Bar** (`src/components/Navbar.jsx`) — Transparent-to-frosted scroll transition, underline hover animations, highlighted Reserve CTA, and animated mobile drawer.
2. **Cinematic Hero** (`src/components/HeroSection.jsx`) — Parallax interior backdrop, staggered mask reveal headline, dual CTAs, and animated scroll indicator.
3. **Brand Story** (`src/components/BrandStory.jsx`) — Asymmetrical editorial layout with image mask reveals and animated counters.
4. **Signature Dishes** (`src/components/SignatureDishes.jsx`) — 4 interactive dish cards with INR pricing, hover zoom, and drift motion.
5. **Interactive Menu** (`src/components/InteractiveMenu.jsx`) — Animated category switching across Starters, Main Course, Desserts, and Beverages.
6. **Scroll-Driven Visual Storytelling** (`src/components/ScrollVisualStory.jsx`) — Differential-speed parallax chapters from timber ignition to plated dining.
7. **Restaurant Experience** (`src/components/ExperienceSection.jsx`) — 3 editorial cards showcasing the Open-Hearth Counter, Dining Room, and Cellar Bar.
8. **Signature Experience Banner** (`src/components/SignatureExperienceBanner.jsx`) — Full-width Nine-Course Hearth Tasting showcase with scroll-linked orbital ring and parallax backdrop.
9. **Gallery & Lightbox** (`src/components/GallerySection.jsx`) — Asymmetric masonry grid with keyboard-accessible (`Esc`, `←`, `→`) full-screen lightbox.
10. **Customer Testimonials** (`src/components/TestimonialsSection.jsx`) — Direction-aware animated slider clearly marked as fictional demo content.
11. **Table Reservation** (`src/components/ReservationSection.jsx`) — Full client-side validation and honest demo request preview (explicitly states no live booking is confirmed).
12. **Location & Contact** (`src/components/LocationContact.jsx`) — Fictional Bengaluru address, hours, copy-to-clipboard action, architectural map placeholder, and floating concierge button.
13. **Footer** (`src/components/Footer.jsx`) — Dark editorial footer with navigation, hours, Instagram link, and honest demo newsletter subscription state.

## Running Locally

Install [Node.js](https://nodejs.org/) (v18+), then run:

```bash
npm install
npm run dev
```
