/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { VisitAndFaqSection } from './components/VisitAndFaqSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#082E1C]">
        <Preloader />
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <HeritageSection />
          <MenuSection />
          <VisitAndFaqSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
