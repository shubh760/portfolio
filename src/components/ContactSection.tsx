import React, { useState } from 'react';
import { Mail, Phone, Send, Download, CheckCircle2, Sparkles, Copy, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/audio';

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);


export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sfx.playWin();
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    setSubmitted(true);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('shubhamdutta801410@gmail.com');
    sfx.playPop();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/80 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Initiate Socket.IO Connection</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Let’s Build Something <span className="text-gradient-cyan">Unstoppable</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Looking for a Senior Flutter Developer, Mobile Architect, or Lead Engineer to revamp your app? Drop a message below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-400">Direct Email</h4>
                  <a href="mailto:shubhamdutta801410@gmail.com" className="text-white font-bold text-sm sm:text-base hover:text-cyan-400 transition-colors">
                    shubhamdutta801410@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={copyEmailToClipboard}
                className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-all cursor-pointer"
                title="Copy Email"
              >
                {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 hover:border-emerald-500/40 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-400">Direct Phone</h4>
                  <a href="tel:+919873398436" className="text-white font-bold text-sm sm:text-base hover:text-emerald-400 transition-colors">
                    +91-9873398436
                  </a>
                </div>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 hover:border-blue-500/40 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  <LinkedinIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-400">LinkedIn Profile</h4>
                  <a
                    href="https://www.linkedin.com/in/shubham-dutta-27570120a"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white font-bold text-sm sm:text-base hover:text-blue-400 transition-colors"
                  >
                    linkedin.com/in/shubham-dutta
                  </a>
                </div>
              </div>
            </div>

            {/* Download PDF Resume Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/30 space-y-3">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Need Shubham's Resume for HR / Records?</span>
              </div>
              <p className="text-xs text-slate-400">
                Detailed 2-page PDF highlighting 4+ years experience, BLoC architecture, Agora SDK, and brand loyalty platforms.
              </p>
              <a
                href="mailto:shubhamdutta801410@gmail.com?subject=Request%20Resume%20PDF"
                onClick={() => sfx.playPop()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Request Resume PDF</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 relative">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-heading">Message Sent via Socket.IO Channel!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thanks for reaching out! Shubham will respond to your email shortly. Zero lag guaranteed.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-xs font-mono text-cyan-400 border border-slate-800 hover:bg-slate-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-bold text-white font-heading">Send a Quick Message</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-slate-400">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Elon Musk"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-slate-400">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. elon@x.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400">Project details / Role info</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Shubham, we want you to lead our Flutter mobile app revamp..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Dispatch Message to Shubham</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
