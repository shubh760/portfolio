import React, { useState, useEffect } from 'react';
import { Bug, Sparkles, ShieldCheck, Trophy, Zap, RefreshCw, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/audio';

interface BugItem {
  id: number;
  label: string;
  sizeMB: number;
  x: number;
  y: number;
}

const bugList = [
  { label: 'Memory Leak', sizeMB: 128 },
  { label: 'NullPointer', sizeMB: 64 },
  { label: 'UI Frame Lag', sizeMB: 256 },
  { label: 'Uncaught Exception', sizeMB: 512 },
  { label: 'Unhandled Promise', sizeMB: 96 },
];

export default function StabilityLab() {
  const [score, setScore] = useState(0);
  const [ramSaved, setRamSaved] = useState(0);
  const [bugs, setBugs] = useState<BugItem[]>([]);
  const [logMessage, setLogMessage] = useState("Click on popping bugs to optimize memory in real-time!");

  const spawnBug = () => {
    const randomBug = bugList[Math.floor(Math.random() * bugList.length)];
    const newBug: BugItem = {
      id: Date.now() + Math.random(),
      label: randomBug.label,
      sizeMB: randomBug.sizeMB,
      x: Math.floor(Math.random() * 75) + 10,
      y: Math.floor(Math.random() * 65) + 15,
    };
    setBugs((prev) => [...prev.slice(-4), newBug]);
  };

  useEffect(() => {
    spawnBug();
    const interval = setInterval(spawnBug, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleSquash = (bug: BugItem, e: React.MouseEvent) => {
    e.stopPropagation();
    sfx.playSquash();

    try {
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      confetti({
        particleCount: 15,
        spread: 50,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#06b6d4', '#3b82f6', '#10b981'],
      });
    } catch {
      // Ignore
    }

    setScore((s) => s + 1);
    setRamSaved((r) => r + bug.sizeMB);
    setLogMessage(`Squashed ${bug.label}! Freed ${bug.sizeMB}MB RAM.`);
    setBugs((prev) => prev.filter((b) => b.id !== bug.id));
  };

  return (
    <section id="stability-lab" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Stability Lab</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Performance & <span className="text-gradient-cyan">Zero-Crash Lab</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Demonstrating Shubham's crash-free architecture. Squash popping bugs to optimize mobile memory live!
          </p>
        </div>

        {/* Interactive Canvas */}
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 relative">
          
          {/* Header metrics */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-300">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>Squashed:</span>
                <span className="text-lg font-bold text-amber-400">{score}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>RAM Freed:</span>
                <span className="text-lg font-bold text-cyan-400">{ramSaved} MB</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
              <span>0% Production Crash Rate</span>
            </div>
          </div>

          {/* Interactive Playground */}
          <div className="h-[320px] sm:h-[380px] my-6 rounded-2xl bg-slate-950 border border-slate-800/80 relative overflow-hidden select-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>

            {bugs.map((b) => (
              <button
                key={b.id}
                onClick={(e) => handleSquash(b, e)}
                style={{ top: `${b.y}%`, left: `${b.x}%` }}
                className="absolute px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-mono text-xs font-bold shadow-lg flex items-center gap-1.5 hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-white/20 z-20 animate-pulse"
              >
                <Bug className="w-4 h-4 text-amber-300" />
                <span>{b.label}</span>
                <span className="bg-black/40 px-1.5 py-0.5 rounded text-[10px]">-{b.sizeMB}MB</span>
              </button>
            ))}

            {bugs.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 gap-2">
                <ShieldCheck className="w-12 h-12 text-emerald-400 animate-pulse" />
                <p className="font-mono text-xs text-emerald-300">Clean Codebase - 0 Memory Leaks Remaining!</p>
                <button
                  onClick={spawnBug}
                  className="mt-2 px-3 py-1.5 rounded-lg bg-slate-900 text-xs text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer border border-slate-800"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Spawn More Bugs</span>
                </button>
              </div>
            )}
          </div>

          {/* Log Message */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-slate-400">Lab Log:</span>
            <span className="text-white truncate">{logMessage}</span>
          </div>

        </div>
      </div>
    </section>
  );
}
