import React, { useState, useEffect } from 'react';
import { Search, X, Command, Sparkles, Terminal, Mail, Phone, ExternalLink, Code } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/audio';

interface CmdKProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CmdKModal({ isOpen, onClose }: CmdKProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          sfx.playKeypress();
          // open modal handled by parent state
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      title: 'Explore Featured Case Studies',
      icon: Sparkles,
      action: () => {
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      title: 'Test Stability & Memory Leak Lab',
      icon: Code,
      action: () => {
        document.getElementById('stability-lab')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      title: 'View Engineering Mastery & Tech Stack',
      icon: Terminal,
      action: () => {
        document.getElementById('mastery')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      title: 'Email Shubham Directly',
      icon: Mail,
      action: () => {
        window.location.href = 'mailto:shubhamdutta801410@gmail.com';
        onClose();
      }
    },
    {
      title: 'Dispatch Instant Job Offer 🎉',
      icon: Sparkles,
      action: () => {
        sfx.playWin();
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        setTimeout(() => {
          window.location.href = 'mailto:shubhamdutta801410@gmail.com?subject=Senior%20Flutter%20Developer%20Role';
        }, 1200);
        onClose();
      }
    }
  ];

  const filtered = actions.filter((a) => a.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-md">
      <div className="w-full max-w-xl glass-card rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Search input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-sm text-white focus:outline-none placeholder-slate-500 font-mono"
            autoFocus
          />
          <button onClick={onClose} className="text-slate-500 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1 font-mono text-xs">
          {filtered.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  sfx.playPop();
                  item.action();
                }}
                className="w-full p-3 rounded-xl hover:bg-slate-900 text-left text-slate-200 hover:text-white flex items-center justify-between transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <IconComponent className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span>{item.title}</span>
                </div>
                <span className="text-[10px] text-slate-500 group-hover:text-cyan-400">Execute ↵</span>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="p-6 text-center text-slate-500">
              No matching commands found.
            </div>
          )}
        </div>

        <div className="p-3 bg-slate-950/80 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex items-center justify-between">
          <span>Tip: Press <kbd className="px-1 bg-slate-800 rounded">ESC</kbd> to dismiss</span>
          <span className="text-cyan-400 font-bold">Shubham OS v4.0</span>
        </div>

      </div>
    </div>
  );
}
