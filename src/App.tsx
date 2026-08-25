import React, { useState } from 'react';
import SpotlightBackground from './components/SpotlightBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsTicker from './components/StatsTicker';
import CaseStudies from './components/CaseStudies';
import TechMastery from './components/TechMastery';
import StabilityLab from './components/StabilityLab';
import AppReviewsParody from './components/AppReviewsParody';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CmdKModal from './components/CmdKModal';

export default function App() {
  const [activeApp, setActiveApp] = useState(0);
  const [cmdKOpen, setCmdKOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      
      {/* Background Spotlight Glow & Scroll Parallax Orbs */}
      <SpotlightBackground />

      {/* Header Navigation */}
      <Navbar onOpenCmdK={() => setCmdKOpen(true)} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero activeApp={activeApp} setActiveApp={setActiveApp} onOpenCmdK={() => setCmdKOpen(true)} />
        <StatsTicker />
        <CaseStudies setActiveApp={setActiveApp} />
        <TechMastery />
        <StabilityLab />
        <AppReviewsParody />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenTerminal={() => setCmdKOpen(true)} />

      {/* Command Palette Modal (Cmd + K) */}
      <CmdKModal isOpen={cmdKOpen} onClose={() => setCmdKOpen(false)} />
    </div>
  );
}
