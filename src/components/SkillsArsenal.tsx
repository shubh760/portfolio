import React from 'react';
import { Smartphone, Radio, Server, CreditCard, Code, Wrench, Shield, CheckCircle } from 'lucide-react';
import { sfx } from '../utils/audio';

const skillCategories = [
  {
    title: 'Mobile Core Engine',
    icon: Smartphone,
    color: 'from-cyan-500 to-blue-600',
    skills: [
      { name: 'Flutter', level: 98, note: '4+ Years of Production App Development' },
      { name: 'Dart', level: 96, note: 'AsyncStreams, Generators & Isolate Workers' },
      { name: 'BLoC Architecture', level: 95, note: 'Predictable, Reactive State Management' },
      { name: 'UI/UX Execution', level: 94, note: 'Figma to 60 FPS Pixel-Perfect Layouts' },
      { name: 'Memory Optimization', level: 98, note: 'Zero Leaks & Instant Load Times' },
    ]
  },
  {
    title: 'Real-time & Video Systems',
    icon: Radio,
    color: 'from-purple-500 to-indigo-600',
    skills: [
      { name: 'Agora SDK', level: 92, note: 'Group Video Calling (10+ Participants)' },
      { name: 'Socket.IO', level: 94, note: '1:1 & Group Chat with Role Access' },
      { name: 'WebSockets Sync', level: 90, note: 'Low Latency State Syncing' },
      { name: 'Crashlytics Real-Time', level: 96, note: 'Instant Error Detection & Fixes' },
    ]
  },
  {
    title: 'Backend & Payments',
    icon: CreditCard,
    color: 'from-emerald-500 to-teal-600',
    skills: [
      { name: 'REST APIs', level: 95, note: 'Clean JSON Contracts & Caching' },
      { name: 'Razorpay Integration', level: 92, note: 'Secure Checkout & Booking Pipelines' },
      { name: 'Custom Payment Gateways', level: 90, note: 'Multi-Currency Transaction Flows' },
      { name: 'Firebase Auth', level: 92, note: 'Secure OAuth & OTP Workflows' },
    ]
  },
  {
    title: 'Languages & Tooling',
    icon: Wrench,
    color: 'from-amber-500 to-orange-600',
    skills: [
      { name: 'C++', level: 85, note: 'Native Performance & Data Structures' },
      { name: 'Go (Golang)', level: 80, note: 'Concurrent Services & Utilities' },
      { name: 'Build Runner & CodeGen', level: 95, note: 'Automated Model & State Generation' },
      { name: 'Git / Jira / ClickUp', level: 95, note: 'Agile Ownership & Sprint Collaboration' },
    ]
  }
];

export default function SkillsArsenal() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            The Developer <span className="text-gradient-cyan">Arsenal</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
             battle-tested technologies and patterns Shubham uses to engineer high-scale mobile applications.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => sfx.playKeypress()}
                className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 hover:border-slate-700 transition-all space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${cat.color} text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-heading">{cat.title}</h3>
                    <p className="text-xs text-slate-400 font-mono">Battle-tested in production</p>
                  </div>
                </div>

                {/* Skills list */}
                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-slate-200">{skill.name}</span>
                        <span className="text-cyan-400 font-bold">{skill.level}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div
                          style={{ width: `${skill.level}%` }}
                          className={`h-full rounded-full bg-gradient-to-r ${cat.color} transition-all duration-1000`}
                        ></div>
                      </div>

                      <p className="text-[11px] text-slate-400">{skill.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
