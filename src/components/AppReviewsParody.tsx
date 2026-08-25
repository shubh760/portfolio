import React from 'react';
import { Star, MessageSquareQuote, ThumbsUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { sfx } from '../utils/audio';

const reviews = [
  {
    author: 'Casio & Hamdard Product Lead',
    role: 'Loyalty & Engagement Platform',
    avatar: '⌚',
    rating: 5,
    quote: 'Shubham refactored our legacy Flutter codebase and reduced app load speed by 50%. Our Casio watches couldn’t even measure the load time!',
    verified: 'Verified Production Client'
  },
  {
    author: 'Chief Pet Officer @ PetMojo',
    role: 'Pet Grooming Booking Platform',
    avatar: '🐶',
    rating: 5,
    quote: 'The Razorpay booking pipeline was so buttery smooth that I didn’t even realize I was booked for a bath until the shampoo hit my paws.',
    verified: 'Verified Doggo User'
  },
  {
    author: 'Head Doctor @ Omniva Telehealth',
    role: 'Group Video & Telehealth',
    avatar: '🩺',
    rating: 5,
    quote: '10+ doctor group video calls powered by Agora SDK with zero lag! Now we can diagnose patients and collaborate live at 60 FPS.',
    verified: 'Verified Telehealth System'
  },
  {
    author: 'Senior Agri-Loan Specialist',
    role: 'EKissanCredit NBFC',
    avatar: '🌾',
    rating: 5,
    quote: 'Digital loan journeys with Aadhaar and land record verification changed everything. Multi-crop calculations take 2 seconds flat now!',
    verified: 'Verified Fintech Platform'
  }
];

export default function AppReviewsParody() {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>App Store & Client Testimonials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            What <span className="text-gradient-gold">Clients & Apps</span> Say
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            Real feedback from brand loyalty platforms, telehealth networks, and happy pet owners.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              onMouseEnter={() => sfx.playPop()}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 hover:border-amber-500/40 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-xs font-mono text-slate-400 ml-2">5.0 / 5.0</span>
                </div>

                {/* Quote */}
                <p className="text-slate-200 text-sm sm:text-base italic leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xl">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm font-heading">{rev.author}</h4>
                    <p className="text-xs text-slate-400 font-mono">{rev.role}</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1 text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{rev.verified}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
