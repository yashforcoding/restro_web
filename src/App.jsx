import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandStory from './components/BrandStory';
import SignatureDishes from './components/SignatureDishes';
import InteractiveMenu from './components/InteractiveMenu';
import ScrollVisualStory from './components/ScrollVisualStory';
import ExperienceSection from './components/ExperienceSection';
import SignatureExperienceBanner from './components/SignatureExperienceBanner';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import ReservationSection from './components/ReservationSection';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import { CustomCursor, ScrollProgress } from './components/MotionPrimitives';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#141310] text-[#F3EBDD] selection:bg-[#D76B32] selection:text-[#141310]">
        {/* Subtle Global Film Grain Overlay */}
        <div aria-hidden="true" className="fixed inset-0 z-50 film-grain opacity-60" />

        {/* Scroll Progress Hairline & Desktop Cursor Follower */}
        <ScrollProgress />
        <CustomCursor />

        {/* Navigation */}
        <Navbar />

        {/* Main Editorial Flow */}
        <main>
          <HeroSection />
          <BrandStory />
          <SignatureDishes />
          <InteractiveMenu />
          <ScrollVisualStory />
          <ExperienceSection />
          <SignatureExperienceBanner />
          <GallerySection />
          <TestimonialsSection />
          <ReservationSection />
          <LocationContact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
