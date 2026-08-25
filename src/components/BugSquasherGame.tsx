import React, { useState, useEffect } from 'react';
import { Bug, Sparkles, ShieldCheck, Trophy, Zap, RefreshCw, Flame, FlameKindling } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/audio';

interface BugItem {
  id: number;
  type: string;
  label: string;
  sizeMB: number;
  x: number;
  y: number;
  color: string;
}

const bugTypes = [
  { label: 'Memory Leak', type: 'leak', sizeMB: 128, color: 'from-amber-500 to-red-500' },
  { label: 'NullPointerException', type: 'npe', sizeMB: 64, color: 'from-purple-500 to-pink-500' },
  { label: 'UI Frame Drop', type: 'lag', sizeMB: 256, color: 'from-cyan-500 to-blue-500' },
  { label: 'Uncaught Exception', type: 'crash', sizeMB: 512, color: 'from-red-600 to-rose-700' },
  { label: 'Unhandled Promise', type: 'async', sizeMB: 96, color: 'from-emerald-500 to-teal-600' },
];

const funnyQuotes = [
  "Memory leak squashed! Flutter Engine freed 128MB RAM!",
  "Boom! Null Pointer caught before Crashlytics triggered!",
  "UI thread is now locked at 60 FPS buttery smooth performance!",
  "BLoC state management restored! Zero recurring crash builds!",
  "Refactored legacy spaghetti code into clean Dart modules!",
  "Hamdard & Casio app speed improved by another 50%!"
];

export default function BugSquasherGame() {
  const [score, setScore] = useState(0);
  const [ramFreed, setRamFreed] = useState(0);
  const [activeBugs, setActiveBugs] = useState<BugItem[]>([]);
  const [latestQuote, setLatestQuote] = useState("Click on any popping bug to squash it and optimize RAM!");
  const [rank, setRank] = useState("Junior Debugger");

  // Spawn random bug
  const spawnBug = () => {
    const randomType = bugTypes[Math.floor(Math.random() * bugTypes.length)];
    const newBug: BugItem = {
      id: Date.now() + Math.random(),
      type: randomType.type,
      label: randomType.label,
      sizeMB: randomType.sizeMB,
      x: Math.floor(Math.random() * 75) + 10,
      y: Math.floor(Math.random() * 70) + 15,
      color: randomType.color,
    };
    setActiveBugs((prev) => [...prev.slice(-5), newBug]);
  };

  useEffect(() => {
    // Initial bugs
    spawnBug();
    spawnBug();

    const interval = setInterval(() => {
      spawnBug();
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  const handleSquash = (bug: BugItem, e: React.MouseEvent) => {
    e.stopPropagation();
    sfx.playSquash();

    // Trigger mini confetti at cursor
    try {
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      confetti({
        particleCount: 15,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#06b6d4', '#3b82f6', '#f59e0b', '#10b981'],
      });
    } catch {
      // Fallback if confetti fails
    }

    const newScore = score + 1;
    const newRam = ramFreed + bug.sizeMB;
    setScore(newScore);
    setRamFreed(newRam);

    // Update quote
    const randomQ = funnyQuotes[Math.floor(Math.random() * funnyQuotes.length)];
    setLatestQuote(randomQ);

    // Remove squashed bug
    setActiveBugs((prev) => prev.filter((b) => b.id !== bug.id));

    // Update rank
    if (newScore >= 20) setRank("👑 Shubham Dutta Level Exterminator");
    else if (newScore >= 12) setRank("⚡ Senior Flutter Architect");
    else if (newScore >= 6) setRank("🔥 BLoC Master");
    else if (newScore >= 3) setRank("🔨 Bug Hunter");
  };

  return (
    <section id="bug-squasher" className="py-20 relative overflow-hidden bg-slate-950/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
            <Bug className="w-4 h-4 text-amber-400" />
            <span>Interactive Mini-Game</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            The Memory Leak & <span className="text-gradient-gold">Crash Exterminator</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base">
            Want to see how Shubham maintains a <span className="text-emerald-400 font-bold">100% crash-free record</span>? Click floating bugs below to squash them in real-time!
          </p>
        </div>

        {/* Game Console Window */}
        <div className="max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          
          {/* Header Stats Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>Bugs Squashed:</span>
                <span className="text-lg font-bold text-amber-400">{score}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>RAM Saved:</span>
                <span className="text-lg font-bold text-cyan-400">{ramFreed} MB</span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-slate-400">Current Rank:</span>
              <span className="text-purple-300 font-bold">{rank}</span>
            </div>
          </div>

          {/* Game Canvas Box */}
          <div className="h-[340px] sm:h-[400px] my-4 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-800/80 relative overflow-hidden select-none">
            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

            {/* Background Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
              <span className="font-heading font-black text-7xl sm:text-9xl text-cyan-400">FLUTTER</span>
            </div>

            {/* Active Floating Bugs */}
            {activeBugs.map((bug) => (
              <button
                key={bug.id}
                onClick={(e) => handleSquash(bug, e)}
                style={{ top: `${bug.y}%`, left: `${bug.x}%` }}
                className={`absolute px-3 py-2 rounded-xl bg-gradient-to-r ${bug.color} text-white font-mono text-xs font-bold shadow-lg flex items-center gap-1.5 hover:scale-110 active:scale-90 transition-transform cursor-pointer animate-bounce border border-white/20 z-20`}
              >
                <Bug className="w-4 h-4 animate-spin" />
                <span>{bug.label}</span>
                <span className="bg-black/30 px-1.5 py-0.5 rounded text-[10px]">-{bug.sizeMB}MB</span>
              </button>
            ))}

            {/* Empty state hint if all bugs squashed */}
            {activeBugs.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center flex-col text-slate-400 gap-2">
                <ShieldCheck className="w-12 h-12 text-emerald-400 animate-pulse" />
                <p className="font-mono text-sm text-emerald-300">Codebase Clean & Crash-Free!</p>
                <button
                  onClick={spawnBug}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:bg-slate-700 flex items-center gap-1 mt-2 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Spawn More Bugs</span>
                </button>
              </div>
            )}
          </div>

          {/* Funny Live Commentary Box */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shrink-0"></span>
            <span className="text-slate-400">Exterminator Log:</span>
            <span className="text-white truncate">{latestQuote}</span>
          </div>

        </div>
      </div>
    </section>
  );
}
