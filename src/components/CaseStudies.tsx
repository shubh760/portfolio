import React, { useState } from 'react';
import { Smartphone, Zap, Flame, Video, CreditCard, HeartPulse, CheckCircle2, Sparkles, ArrowUpRight, Layers } from 'lucide-react';
import { sfx } from '../utils/audio';

interface CaseStudiesProps {
  setActiveApp: (id: number) => void;
}

const caseStudies = [
  {
    id: 0,
    title: 'Kounter Loyalty Engine',
    subtitle: 'Brand Engagement & Multi-Brand Rewards Platform',
    category: 'High-Scale Loyalty Platform',
    color: 'from-cyan-500/20 via-blue-500/20 to-transparent',
    borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
    accentColor: 'text-cyan-400',
    badge: '50% Load Time Reduction',
    icon: Flame,
    overview: 'Engineered state architecture refactor and memory leak elimination for high-volume brand loyalty systems supporting global brands like Casio, Hamdard, and Everest.',
    brands: ['Casio', 'Hamdard', 'Everest'],
    techStack: ['Flutter', 'Dart', 'BLoC Architecture', 'Firebase Crashlytics', 'REST APIs'],
    outcomes: [
      'Achieved a 50% reduction in app load time via architecture refactoring',
      'Squashed long-standing memory leaks, creating a 100% crash-free build',
      'Built multi-brand scalability supporting diverse customer loyalty reward rules'
    ]
  },
  {
    id: 1,
    title: 'Omniva Telehealth Engine',
    subtitle: 'Low-Latency Group Video & Real-time Chat',
    category: 'Healthcare & Real-time Systems',
    color: 'from-purple-500/20 via-indigo-500/20 to-transparent',
    borderColor: 'border-purple-500/30 hover:border-purple-500/60',
    accentColor: 'text-purple-400',
    badge: 'Agora SDK 10+ Video Callers',
    icon: Video,
    overview: 'Built group video calling supporting 10+ participants with ultra-low latency using Agora SDK, along with a Socket.IO real-time role-based chat engine and custom payment pipelines.',
    techStack: ['Flutter', 'Agora SDK', 'Socket.IO', 'Custom Multi-Currency Payments', 'BLoC'],
    outcomes: [
      'Engineered group video consultation rooms for 10+ simultaneous participants',
      'Developed 1:1 and role-based group chat with real-time status indicators',
      'Redesigned 20+ mobile screens for smooth UI/UX navigation consistency'
    ]
  },
  {
    id: 2,
    title: 'EKissan FinTech Platform',
    subtitle: 'Digital Farmer Loan Journeys & Multi-Land Validation',
    category: 'Fintech & NBFC Systems',
    color: 'from-emerald-500/20 via-teal-500/20 to-transparent',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    accentColor: 'text-emerald-400',
    badge: 'Zero Manual Paperwork',
    icon: CreditCard,
    overview: 'Built fully digital loan onboarding for agricultural financing including land record verifications, Aadhaar authentication, and dynamic multi-crop calculation algorithms.',
    techStack: ['Flutter', 'Aadhaar Auth', 'Land Records API', 'Dynamic Loan Engine', 'BLoC'],
    outcomes: [
      'Digitized paper-heavy loan approval flows into instant mobile workflows',
      'Built multi-crop and multi-land validation calculation logic',
      'Reduced manual verification overhead by over 70%'
    ]
  },
  {
    id: 3,
    title: 'PetMojo Service Marketplace',
    subtitle: 'Pet Grooming & Service Booking Engine',
    category: 'Consumer Service Platform',
    color: 'from-amber-500/20 via-orange-500/20 to-transparent',
    borderColor: 'border-amber-500/30 hover:border-amber-500/60',
    accentColor: 'text-amber-400',
    badge: 'Pixel-Perfect UI',
    icon: HeartPulse,
    overview: 'Built end-to-end booking, service catalog pricing, Razorpay payment integrations, and proactive error tracking with Firebase Crashlytics.',
    techStack: ['Flutter', 'Razorpay', 'Firebase Crashlytics', 'Figma to Code', 'REST APIs'],
    outcomes: [
      'Executed pixel-perfect UI execution matching Figma designs across device sizes',
      'Integrated Razorpay checkout pipelines with automatic tax/pricing engines',
      'Implemented proactive crash monitoring ensuring high production uptime'
    ]
  }
];

export default function CaseStudies({ setActiveApp }: CaseStudiesProps) {
  const [activeTab, setActiveTab] = useState(0);
  const currentCase = caseStudies[activeTab];

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Featured Products & Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              Interactive <span className="text-gradient-cyan">Product Showcase</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Delivering production mobile architectures engineered for speed, zero crashes, and scalable user experiences.
            </p>
          </div>

          {/* Product selector buttons */}
          <div className="flex flex-wrap gap-2">
            {caseStudies.map((study) => (
              <button
                key={study.id}
                onClick={() => {
                  sfx.playPop();
                  setActiveTab(study.id);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === study.id
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-105'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{study.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Product Case Study Display */}
        <div className={`glass-card rounded-3xl p-6 sm:p-10 border ${currentCase.borderColor} transition-all duration-500 relative overflow-hidden`}>
          <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-br ${currentCase.color} blur-3xl pointer-events-none`}></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                  {currentCase.category}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {currentCase.badge}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-heading leading-tight">
                  {currentCase.title}
                </h3>
                <p className="text-sm font-mono text-cyan-400 mt-1">{currentCase.subtitle}</p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {currentCase.overview}
              </p>

              {/* Brands badge if available */}
              {currentCase.brands && (
                <div className="flex items-center gap-2 text-xs font-mono text-amber-300 bg-amber-500/10 p-3 rounded-2xl border border-amber-500/20">
                  <span className="font-bold text-amber-400">Deployed Brands:</span>
                  <span>{currentCase.brands.join(' • ')}</span>
                </div>
              )}

              {/* Key Technical Outcomes */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Engineering Outcomes</h4>
                <div className="space-y-2">
                  {currentCase.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 bg-slate-950/70 p-3 rounded-2xl border border-slate-800/80">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${currentCase.accentColor}`} />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="pt-2 flex flex-wrap gap-2">
                {currentCase.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-xl bg-slate-950 text-slate-400 text-xs font-mono border border-slate-800">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Preview CTA */}
              <div className="pt-3">
                <button
                  onClick={() => {
                    sfx.playPop();
                    setActiveApp(currentCase.id);
                    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105"
                >
                  <Smartphone className="w-4 h-4 text-cyan-400" />
                  <span>Preview Product on 3D Floating Phone 📱</span>
                </button>
              </div>

            </div>

            {/* Visual Card Side */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className={`w-full h-80 sm:h-96 rounded-3xl bg-gradient-to-br ${currentCase.color} border border-slate-800 p-8 flex flex-col items-center justify-center text-center relative group`}>
                <currentCase.icon className={`w-20 h-20 ${currentCase.accentColor} mb-6 group-hover:scale-110 transition-transform`} />
                <h4 className="font-heading font-extrabold text-2xl text-white mb-2">{currentCase.title}</h4>
                <p className="text-xs text-slate-300 font-mono max-w-xs">{currentCase.subtitle}</p>
                <span className="mt-6 px-4 py-1.5 rounded-full bg-slate-950/90 text-cyan-300 text-xs font-mono border border-cyan-500/30">
                  {currentCase.badge}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
