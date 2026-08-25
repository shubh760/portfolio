import React from 'react';
import { Zap, ShieldCheck, Cpu, Code2, Coffee, Flame, Radio, Award } from 'lucide-react';

export default function StatsTicker() {
  const tickerItems = [
    { icon: Zap, text: "50% App Load Time Reduction", highlight: "Almonds AI" },
    { icon: ShieldCheck, text: "0 Recurring Crash Reports", highlight: "Production Builds" },
    { icon: Radio, text: "Agora SDK 10+ Video Callers", highlight: "Omniva Telehealth" },
    { icon: Code2, text: "Realtime Socket.IO Chat", highlight: "Role-Based Messaging" },
    { icon: Award, text: "Brand Loyalty Engines", highlight: "Casio, Hamdard & Everest" },
    { icon: Cpu, text: "Digital Farmer Loan Workflows", highlight: "EKissan Credit" },
    { icon: Coffee, text: "4,800+ Cups of Coffee", highlight: "Fueling Flutter Code" },
  ];

  return (
    <div className="w-full bg-slate-950/80 border-y border-slate-800/80 py-4 overflow-hidden relative backdrop-blur-md">
      <div className="flex space-x-12 animate-marquee whitespace-nowrap">
        {[...tickerItems, ...tickerItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="inline-flex items-center gap-2.5 text-xs font-mono text-slate-300">
              <Icon className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white">{item.text}</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] px-2 py-0.5 rounded-full border border-cyan-500/30">
                {item.highlight}
              </span>
              <span className="text-slate-700 ml-4">•</span>
            </div>
          );
        })}
      </div>
      
      {/* CSS Animation keyframe inline */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
