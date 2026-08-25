import React from 'react';
import { Briefcase, Calendar, Award, CheckCircle2, GraduationCap, Flame, ArrowUpRight } from 'lucide-react';
import { sfx } from '../utils/audio';

const experiences = [
  {
    role: 'Flutter Developer',
    company: 'Almonds AI',
    project: 'Kounter (Loyalty & Brand Engagement Platform)',
    period: 'Current',
    location: 'India',
    color: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
    achievements: [
      'Revamped legacy Flutter codebase by refactoring architecture and optimizing state management, achieving 50% reduction in app load time.',
      'Identified and fixed critical memory leaks, significantly improving runtime performance and app stability.',
      'Resolved long-standing crashing issues entirely, delivering a stable production build with zero recurring crash reports.',
      'Led complete UI revamp modernizing layouts and improving UX consistency across multi-device form factors.',
      'Implemented brand-specific loyalty integrations for Hamdard, Casio, and Everest.'
    ]
  },
  {
    role: 'Senior Flutter Developer',
    company: 'Knovator Technologies',
    project: 'Omniva Telehealth',
    period: 'Nov 2024 – Dec 2025',
    location: 'India',
    color: 'border-cyan-500/50 bg-cyan-500/10 text-cyan-300',
    achievements: [
      'Led UI improvements across 20+ screens, improving navigation consistency and reducing UI-related issues.',
      'Implemented group video calling for 10+ participants using Agora SDK with stable low-latency performance.',
      'Built a real-time chat system using Socket.IO supporting 1:1 and group messaging with role-based access.',
      'Integrated custom payment flows with secure multi-currency transaction handling.',
      'Collaborated with backend and QA teams to deliver stable releases with real-time crash monitoring.'
    ]
  },
  {
    role: 'Flutter Developer',
    company: 'BankBenchers',
    project: 'EKissanCredit (NBFC Platform)',
    period: 'Jun 2024 – Sep 2024',
    location: 'India',
    color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
    achievements: [
      'Developed end-to-end digital loan workflows including land records, bank onboarding, and Aadhaar authentication.',
      'Built dynamic loan calculation logic supporting multi-crop and multi-land scenarios with accurate validations.',
      'Reduced manual processing by enabling fully digital farmer loan journeys.'
    ]
  },
  {
    role: 'Flutter Developer',
    company: 'PetMojo',
    project: 'PetMojo (Pet Grooming Service)',
    period: 'Sep 2022 – Mar 2024',
    location: 'India',
    color: 'border-purple-500/50 bg-purple-500/10 text-purple-300',
    achievements: [
      'Implemented complete booking and payment pipelines including service catalog, pricing, taxes, and Razorpay integration.',
      'Built responsive, pixel-perfect UI from Figma designs across multiple device sizes.',
      'Integrated Firebase Crashlytics and improved production stability through proactive error monitoring.'
    ]
  }
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Work Experience & <span className="text-gradient-cyan">Track Record</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Over 4+ years of hands-on mobile engineering leadership across AI platforms, telehealth, fintech, and consumer apps.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-slate-800 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              
              {/* Glowing Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-500 group-hover:scale-125 transition-transform flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              </div>

              {/* Card Container */}
              <div
                onMouseEnter={() => sfx.playPop()}
                className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">{exp.role}</h3>
                    <p className="text-cyan-400 font-mono text-sm font-semibold">{exp.company}</p>
                    <p className="text-xs text-slate-400 italic">Project: {exp.project}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${exp.color}`}>
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Achievements List */}
                <div className="space-y-2 pt-2">
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}

          {/* Education Card at end of timeline */}
          <div className="relative group pt-4">
            <div className="absolute -left-[31px] sm:-left-[47px] top-6 w-6 h-6 rounded-full bg-slate-900 border-2 border-purple-500 flex items-center justify-center">
              <GraduationCap className="w-3 h-3 text-purple-400" />
            </div>

            <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white font-heading">B.Tech in Computer Science</h3>
                <span className="text-xs font-mono text-purple-300 bg-purple-500/20 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                  Graduate
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400">Satyug Darshan Institute of Technology & Engineering, Faridabad</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
