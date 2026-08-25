import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Command, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { sfx } from '../utils/audio';

interface NavbarProps {
  onOpenCmdK: () => void;
}

export default function Navbar({ onOpenCmdK }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const muted = sfx.toggleMute();
    setIsMuted(muted);
    if (!muted) sfx.playPop();
  };

  const navLinks = [
    { name: 'Products & Apps', href: '#products' },
    { name: 'Engineering Mastery', href: '#mastery' },
    { name: 'Stability Lab ⚡', href: '#stability-lab', highlight: true },
    { name: 'Testimonials', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070d]/80 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-2xl shadow-cyan-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#hero"
          onClick={() => sfx.playPop()}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            ⚡
          </div>
          <div>
            <div className="font-heading font-extrabold text-lg tracking-tight text-white flex items-center gap-2">
              <span>Shubham Dutta</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Senior Lead
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono hidden sm:block">Flutter & Mobile System Architect</p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/70 p-1.5 rounded-full border border-slate-800 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => sfx.playPop()}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                link.highlight
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={toggleSound}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              isMuted
                ? 'bg-slate-900 border-slate-800 text-slate-500'
                : 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/50'
            }`}
            title={isMuted ? 'Unmute SFX' : 'Mute SFX'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              sfx.playKeypress();
              onOpenCmdK();
            }}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
            title="Open Command Palette"
          >
            <Command className="w-4 h-4 text-cyan-400" />
            <span className="hidden lg:inline">Cmd+K</span>
          </button>

          <a
            href="#contact"
            onClick={() => sfx.playPop()}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu */}
        <div className="flex sm:hidden items-center gap-2">
          <button onClick={toggleSound} className="p-2.5 rounded-xl bg-slate-900 text-slate-300">
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2.5 rounded-xl bg-slate-900 text-white">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-3 pb-5 space-y-3 backdrop-blur-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                sfx.playPop();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-xl text-sm font-bold text-slate-200 hover:bg-slate-800"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={() => {
                sfx.playKeypress();
                onOpenCmdK();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono flex items-center justify-center gap-2"
            >
              <Command className="w-4 h-4" />
              <span>Command Palette</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-bold text-center"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
