import React from 'react';
import { ArrowRight, Sparkles, Zap, ShieldCheck, Download, Command } from 'lucide-react';
import Phone3DCanvas from './Phone3DCanvas';
import { sfx } from '../utils/audio';

interface HeroProps {
  activeApp: number;
  setActiveApp: (id: number) => void;
  onOpenCmdK: () => void;
}

export default function Hero({ activeApp, setActiveApp, onOpenCmdK }: HeroProps) {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-cyan-300 text-xs font-mono backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>Available for Senior Mobile Lead & Architect Roles</span>
              <span className="text-slate-500">•</span>
              <span className="text-amber-300 font-bold">4+ Yrs Exp</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-heading text-white leading-[1.05]">
              Designing <br className="hidden sm:block" />
              <span className="text-gradient-flutter">High-Performance</span> <br />
              Mobile Systems.
            </h1>

            {/* Paragraph */}
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Hi, I’m <span className="text-white font-bold">Shubham Dutta</span>. I build production-grade Flutter apps with zero-crash stability, 50% faster load speeds, and real-time video/chat architectures.
            </p>

            {/* Quick Tech Tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
              {['Flutter', 'Dart', 'BLoC Architecture', 'Agora Group Video', 'Socket.IO Chat', 'Razorpay', 'Go', 'C++'].map((t) => (
                <span key={t} className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800/80 text-slate-300 text-xs font-mono">
                  {t}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#products"
                onClick={() => sfx.playPop()}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-sm shadow-2xl shadow-cyan-500/25 transition-all flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Explore Featured Apps</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => {
                  sfx.playKeypress();
                  onOpenCmdK();
                }}
                className="px-5 py-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-all cursor-pointer"
              >
                <Command className="w-4 h-4 text-cyan-400" />
                <span>Command Palette (Cmd+K)</span>
              </button>
            </div>

            {/* High Impact Performance Bar */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-heading">50%</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Load Time Reduction</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-heading">0%</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Recurring Crash Rate</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-heading">10+</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Group Video Callers</div>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Interactive Phone Canvas */}
          <div className="lg:col-span-5 relative">
            <Phone3DCanvas activeApp={activeApp} setActiveApp={setActiveApp} />
          </div>

        </div>
      </div>
    </section>
  );
}
