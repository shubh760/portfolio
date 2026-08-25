import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/audio';

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InteractiveTerminal({ isOpen, onClose }: TerminalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Array<{ command: string; output: string | React.ReactNode }>>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-cyan-300">
          <p>⚡ Shubham Dutta OS [Version 4.0.0-release]</p>
          <p>Type <span className="text-amber-300 font-bold">help</span> to view available developer commands.</p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    sfx.playKeypress();

    let output: string | React.ReactNode = '';

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-slate-300">
            <p className="text-amber-300 font-bold">Available Commands:</p>
            <p><span className="text-cyan-400 font-bold">flutter doctor</span> - Check system health and developer readiness</p>
            <p><span className="text-cyan-400 font-bold">skills</span> - Display Shubham's core technical stack</p>
            <p><span className="text-cyan-400 font-bold">experience</span> - Show company history and metrics</p>
            <p><span className="text-cyan-400 font-bold">cat resume</span> - View contact details & resume summary</p>
            <p><span className="text-cyan-400 font-bold">sudo hire shubham</span> - Instant offer dispatch protocol 🚀</p>
            <p><span className="text-cyan-400 font-bold">clear</span> - Clear terminal buffer</p>
          </div>
        );
        break;

      case 'flutter doctor':
        output = (
          <div className="space-y-1 text-emerald-400">
            <p>[✓] Flutter (Channel stable, 3.24.0, on macOS 15.0 arm64)</p>
            <p>[✓] Android toolchain - develop for Android devices (SDK version 34.0.0)</p>
            <p>[✓] Xcode - develop for iOS (Xcode 16.0)</p>
            <p>[✓] Chrome - develop for the web</p>
            <p>[✓] Agora SDK & Socket.IO Realtime Video/Chat Engines connected</p>
            <p>[✓] Memory Leaks: 0 Found (Squashed by Shubham)</p>
            <p className="text-cyan-300 font-bold">• Doctor summary: No issues found! Developer ready for Senior Mobile Lead role.</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1 text-purple-300">
            <p>⚡ Mobile Core: Flutter, Dart, BLoC Architecture, State Management</p>
            <p>🎥 Realtime: Agora Video SDK (10+ Callers), Socket.IO 1:1/Group Chat</p>
            <p>💳 Payments & Auth: Razorpay, Custom Gateways, Firebase Auth, Crashlytics</p>
            <p>💻 Languages & Tools: Dart, C++, Go, Git, Build Runner, Jira</p>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-1 text-cyan-300">
            <p>1. Almonds AI (Current) - Kounter Loyalty (50% speedup, 0 crashes, Hamdard/Casio/Everest)</p>
            <p>2. Knovator Technologies (Nov 2024 - Dec 2025) - Omniva Telehealth (Agora video, Socket.IO chat)</p>
            <p>3. BankBenchers (Jun 2024 - Sep 2024) - EKissanCredit NBFC (Digital farmer loan workflows)</p>
            <p>4. PetMojo (Sep 2022 - Mar 2024) - PetMojo Grooming (Razorpay, Figma pixel-perfection)</p>
          </div>
        );
        break;

      case 'cat resume':
        output = (
          <div className="space-y-1 text-slate-200">
            <p className="font-bold text-cyan-400">Shubham Dutta - Senior Flutter Developer (4+ Years Exp)</p>
            <p>📧 Email: shubhamdutta801410@gmail.com</p>
            <p>📱 Phone: +91-9873398436</p>
            <p>🔗 LinkedIn: linkedin.com/in/shubham-dutta-27570120a</p>
          </div>
        );
        break;

      case 'sudo hire shubham':
        sfx.playWin();
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        output = (
          <div className="space-y-1 text-amber-300 font-bold">
            <p>🚀 OFFER DISPATCH PROTOCOL ACTIVATED!</p>
            <p>Congratulations! You just hired a Senior Flutter Developer who cuts load times in half.</p>
            <p className="text-white">Redirecting to email client shubhamdutta801410@gmail.com...</p>
          </div>
        );
        setTimeout(() => {
          window.location.href = 'mailto:shubhamdutta801410@gmail.com?subject=Job%20Opportunity%20for%20Shubham%20Dutta';
        }, 1500);
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case '':
        output = '';
        break;

      default:
        output = (
          <p className="text-rose-400">
            zsh: command not found: {cmd}. Type <span className="text-amber-300">help</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="w-full max-w-3xl bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[500px]">
        
        {/* Window Bar */}
        <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-rose-500 hover:opacity-80"></button>
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-amber-500 hover:opacity-80"></button>
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-emerald-500 hover:opacity-80"></button>
            <span className="text-xs font-mono text-slate-400 ml-2 flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>shubham@flutter-macbook ~ zsh</span>
            </span>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-4 text-slate-200">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.command !== 'welcome' && (
                <div className="flex items-center gap-2 text-cyan-400">
                  <span>shubham@flutter-macbook %</span>
                  <span className="text-white font-bold">{item.command}</span>
                </div>
              )}
              <div>{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Form */}
        <form onSubmit={handleCommandSubmit} className="bg-slate-900/90 border-t border-slate-800 p-3 flex items-center gap-2">
          <span className="text-cyan-400 font-mono text-xs font-bold">shubham@flutter %</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' or 'sudo hire shubham'..."
            className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none placeholder-slate-500"
            autoFocus
          />
          <button type="submit" className="text-slate-400 hover:text-cyan-400">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
