/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PackagesSection } from './components/PackagesSection';
import { HighlightsAndSteps } from './components/HighlightsAndSteps';
import { BlogSection } from './components/BlogSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PackagesSection />
        <HighlightsAndSteps />
        <BlogSection />
        <ContactAndFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
