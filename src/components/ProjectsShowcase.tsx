import React, { useState } from 'react';
import { ExternalLink, Flame, Video, CreditCard, HeartPulse, CheckCircle2, Zap, Smartphone, Sparkles, ChevronRight } from 'lucide-react';
import { sfx } from '../utils/audio';

interface ProjectsProps {
  setActiveApp: (id: number) => void;
}

const projects = [
  {
    id: 0,
    title: 'Kounter Platform',
    category: 'Loyalty & Brand Engagement',
    company: 'Almonds AI',
    period: 'Current',
    color: 'from-amber-500/20 to-red-500/20',
    borderColor: 'border-amber-500/40',
    accentColor: 'text-amber-400',
    badge: '50% Load Time Reduction',
    icon: Flame,
    description: 'Revamped a legacy Flutter codebase by refactoring architecture and state management, achieving a massive 50% reduction in app load speed and eliminating recurring crashes completely.',
    brands: ['Casio', 'Hamdard', 'Everest'],
    techStack: ['Flutter', 'Dart', 'BLoC Architecture', 'Crashlytics', 'REST APIs'],
    deliverables: [
      'Refactored legacy codebase architecture for optimal state management',
      'Identified and fixed critical memory leaks, boosting runtime performance',
      'Delivered production build with zero recurring crash reports',
      'Implemented brand-specific loyalty program engines for major consumer brands'
    ]
  },
  {
    id: 1,
    title: 'Omniva Telehealth',
    category: 'Healthcare & Real-time Video',
    company: 'Knovator Technologies',
    period: 'Nov 2024 – Dec 2025',
    color: 'from-cyan-500/20 to-blue-500/20',
    borderColor: 'border-cyan-500/40',
    accentColor: 'text-cyan-400',
    badge: 'Agora Group Video 10+',
    icon: Video,
    description: 'Led UI improvements across 20+ screens, implemented low-latency group video calls for 10+ participants using Agora SDK, and built a real-time Socket.IO chat system.',
    techStack: ['Flutter', 'Agora SDK', 'Socket.IO', 'Custom Payments', 'BLoC'],
    deliverables: [
      'Built 10+ participant low-latency video calls with Agora SDK',
      'Engineered 1:1 and group real-time messaging with role-based access',
      'Modernized 20+ screen UI layouts for navigational consistency',
      'Integrated custom multi-currency payment flows'
    ]
  },
  {
    id: 2,
    title: 'EKissanCredit',
    category: 'Fintech & NBFC Digital Loans',
    company: 'BankBenchers',
    period: 'Jun 2024 – Sep 2024',
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/40',
    accentColor: 'text-emerald-400',
    badge: 'Zero Manual Paperwork',
    icon: CreditCard,
    description: 'Engineered end-to-end digital farmer loan workflows including land records, bank onboarding, Aadhaar authentication, and dynamic multi-crop loan validation logic.',
    techStack: ['Flutter', 'Aadhaar Auth', 'Land Record API', 'Dynamic Loan Calc', 'BLoC'],
    deliverables: [
      'Developed end-to-end digital loan onboarding for farmers',
      'Built dynamic multi-crop and multi-land loan calculation logic',
      'Integrated Aadhaar authentication and bank onboarding pipelines',
      'Eliminated manual processing for loan validation workflows'
    ]
  },
  {
    id: 3,
    title: 'PetMojo App',
    category: 'Pet Grooming & Service Marketplace',
    company: 'PetMojo',
    period: 'Sep 2022 – Mar 2024',
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-500/40',
    accentColor: 'text-purple-400',
    badge: 'Pixel Perfect UI',
    icon: HeartPulse,
    description: 'Built complete booking and payment pipelines for pet grooming services with Razorpay integration, pixel-perfect Figma UI execution, and proactive crash monitoring.',
    techStack: ['Flutter', 'Razorpay', 'Firebase Crashlytics', 'Figma to Code', 'REST APIs'],
    deliverables: [
      'Built service catalog, booking, pricing, and Razorpay payment pipelines',
      'Executed pixel-perfect UI designs from Figma across multi-device sizes',
      'Integrated Firebase Crashlytics for proactive error tracking and stability'
    ]
  }
];

export default function ProjectsShowcase({ setActiveApp }: ProjectsProps) {
  const [selectedId, setSelectedId] = useState(0);
  const activeProj = projects[selectedId];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Production Work Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
              Featured <span className="text-gradient-cyan">Mobile Projects</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              High-impact mobile applications engineered for fintech, telehealth, pet care, and brand loyalty platforms.
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {projects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => {
                  sfx.playPop();
                  setSelectedId(proj.id);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedId === proj.id
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{proj.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Project Highlight Card */}
        <div className={`glass-card rounded-3xl p-6 sm:p-10 border ${activeProj.borderColor} relative overflow-hidden`}>
          {/* Ambient Glow */}
          <div className={`absolute -top-32 -right-32 w-80 h-80 rounded-full bg-gradient-to-br ${activeProj.color} opacity-40 blur-3xl pointer-events-none`}></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Project Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-900 border border-slate-800 ${activeProj.accentColor}`}>
                  {activeProj.company}
                </span>
                <span className="text-xs text-slate-400 font-mono">{activeProj.period}</span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 ml-auto sm:ml-0">
                  {activeProj.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                {activeProj.title} <span className="text-slate-400 font-normal text-lg sm:text-xl">({activeProj.category})</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeProj.description}
              </p>

              {/* Brands if available */}
              {activeProj.brands && (
                <div className="flex items-center gap-2 text-xs font-mono text-amber-300 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                  <span className="font-bold text-amber-400">Integrated Brands:</span>
                  <span>{activeProj.brands.join(' • ')}</span>
                </div>
              )}

              {/* Deliverables List */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Key Impact & Technical Execution</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProj.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${activeProj.accentColor}`} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="pt-2 flex flex-wrap gap-2">
                {activeProj.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 text-xs font-mono border border-slate-800">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action: View in 3D phone */}
              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => {
                    sfx.playPop();
                    setActiveApp(activeProj.id);
                    // scroll to hero
                    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Smartphone className="w-4 h-4 text-cyan-400" />
                  <span>Inspect App on 3D Phone Screen 📱</span>
                </button>
              </div>

            </div>

            {/* Project Icon / Visual Box */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className={`w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${activeProj.color} border ${activeProj.borderColor} p-6 flex flex-col items-center justify-center text-center relative group`}>
                <activeProj.icon className={`w-16 h-16 ${activeProj.accentColor} mb-4 group-hover:scale-110 transition-transform`} />
                <h4 className="font-heading font-extrabold text-xl text-white mb-2">{activeProj.title}</h4>
                <p className="text-xs text-slate-300 font-mono max-w-xs">{activeProj.company}</p>
                <span className="mt-4 px-3 py-1 rounded-full bg-slate-950/80 text-cyan-300 text-xs font-mono border border-cyan-500/30">
                  {activeProj.badge}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
