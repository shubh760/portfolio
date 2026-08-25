import React from 'react';
import { Smartphone, Radio, CreditCard, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { sfx } from '../utils/audio';

const masteryGrid = [
  {
    title: 'Mobile App Core Engine',
    icon: Smartphone,
    color: 'from-cyan-500 to-blue-600',
    description: 'Expertise in building scalable, production-grade Flutter applications with clean BLoC architecture and instant load times.',
    skills: ['Flutter Engine (4+ Yrs)', 'Dart Metaprogramming', 'BLoC Architecture', 'Figma to 60 FPS UI', 'Memory Leak Optimization']
  },
  {
    title: 'Real-Time & Video Systems',
    icon: Radio,
    color: 'from-purple-500 to-indigo-600',
    description: 'Engineering low-latency group video calls and real-time messaging infrastructures for telehealth and community platforms.',
    skills: ['Agora SDK (10+ Video Callers)', 'Socket.IO Realtime Chat', 'WebSockets Sync Engine', 'Crashlytics Real-Time Trackers']
  },
  {
    title: 'Fintech & Payment Workflows',
    icon: CreditCard,
    color: 'from-emerald-500 to-teal-600',
    description: 'Integrating multi-currency payment checkout pipelines, digital loan engines, and identity verification.',
    skills: ['Razorpay Checkout Pipelines', 'Custom Multi-Currency Gateways', 'Aadhaar Auth & Onboarding', 'Dynamic Loan Validation Engine']
  },
  {
    title: 'Languages & Developer Tooling',
    icon: Cpu,
    color: 'from-amber-500 to-orange-600',
    description: 'Low-level performance optimization and automated code generation pipelines.',
    skills: ['C++ High Performance', 'Go (Golang) Concurrent Utilities', 'Build Runner Metaprogramming', 'Git / Jira / Agile Workflows']
  }
];

export default function TechMastery() {
  return (
    <section id="mastery" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Technical Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Engineering <span className="text-gradient-cyan">Mastery</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Core technologies and mobile architecture patterns Shubham leverages to build production software.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {masteryGrid.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => sfx.playKeypress()}
                className="glass-card rounded-3xl p-8 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${cat.color} text-white shadow-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-heading">{cat.title}</h3>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Skills tags */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <p className="text-[11px] font-mono uppercase text-slate-500 tracking-wider">Key Competencies</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1.5 rounded-xl bg-slate-950 text-slate-300 text-xs font-mono border border-slate-800/80 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
