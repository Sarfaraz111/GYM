import { Clock, Shield, Award, Dumbbell, Calendar, Heart, EyeOff, Sparkles } from 'lucide-react';
import { LOCAL_INFO } from '../../data';

interface AboutViewProps {
  onOpenInquiry: () => void;
}

export default function AboutView({ onOpenInquiry }: AboutViewProps) {
  return (
    <div className="space-y-16 md:space-y-24 py-12">
      
      {/* Page Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto pt-12">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
          Established in Sindh
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          About The <span className="text-gradient">Royal Legacy</span>
        </h1>
        <p className="text-xs sm:text-base text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
          We established The Royal Fitness Gym because local athletes deserved an international-standard strength temple that refuses to cut corners.
        </p>
      </section>

      {/* Main Introduction Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Visual Showcase */}
        <div className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-[#ff1e1e]/5 rounded-none blur-2xl pointer-events-none" />
          <div className="relative rounded-none overflow-hidden border border-zinc-900 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
              alt="Inside Royal Fitness Gym Larkana" 
              className="w-full h-[400px] object-cover filter brightness-[0.7]"
              referrerPolicy="no-referrer"
            />
            {/* Direct schedule label overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/95 rounded-none border border-zinc-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-white font-display uppercase tracking-wider">
                <Clock className="w-4 h-4 text-[#ff1e1e]" />
                <span>CLEAN ENVIRONMENT PROTOCOL</span>
              </div>
              <p className="text-[11px] text-gray-400 font-light font-sans">
                We clean the entire grid area every Sunday for total dust security and high machine reliability.
              </p>
            </div>
          </div>
        </div>

        {/* Story Text */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white uppercase tracking-tight">
            Our Fitness Philosophy
          </h3>
          
          <div className="space-y-4 font-sans text-sm text-gray-300 font-light leading-relaxed">
            <p>
              At The Royal Fitness Gym, we reject the notion that a fitness center is just a room with weights. We believe in creating a life-altering atmosphere of progressive overload and physical commitment.
            </p>
            <p>
              Whether your focus is shedding stubborn visceral weight, packing on powerlifting muscle mass, or reclaiming endurance levels after years of inactive study, our trainers develop practical, localized steps. We strictly avoid unproven fad diets or costly imported supplements, substituting them with realistic local staples.
            </p>
            <p>
              Importantly, we respect our local customs. That's why we engineered <strong>independent, absolute time slots for ladies and gents</strong>, assuring that everyone can train with zero compromised comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-900/60">
            <div className="space-y-1">
              <span className="text-white font-display font-medium text-sm block">100% Private Women Hour</span>
              <span className="text-xs text-[#ff1e1e] font-mono block">10:00 AM - 03:00 PM (Mon - Sat)</span>
            </div>
            <div className="space-y-1">
              <span className="text-white font-display font-medium text-sm block">High-Energy Gents Hour</span>
              <span className="text-xs text-[#ff1e1e] font-mono block">04:00 PM - 11:30 PM (Mon - Sat)</span>
            </div>
          </div>
        </div>

      </section>

      {/* Mission & Vision Sections with Bento Grid */}
      <section className="bg-[#080808] border-y border-zinc-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <div className="glass-panel p-8 sm:p-10 rounded-none relative overflow-hidden group hover:border-[#ff1e1e]/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ff1e1e]/5 to-transparent rounded-bl-none pointer-events-none" />
            <div className="p-3.5 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 text-[#ff1e1e] rounded-none w-fit">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight mt-6 mb-3">Our Mission</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              To empower the citizens of Larkana with physical resilience. We deliver premium, medically-vetted training support, certified instruction, and custom schedules to make fitness accessible, sustainable, and powerful for students, housewives, and busy professionals.
            </p>
          </div>

          {/* Vision */}
          <div className="glass-panel p-8 sm:p-10 rounded-none relative overflow-hidden group hover:border-[#ff1e1e]/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ff1e1e]/5 to-transparent rounded-bl-none pointer-events-none" />
            <div className="p-3.5 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 text-[#ff1e1e] rounded-none w-fit">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight mt-6 mb-3">Our Vision</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              To be recognized as Sindh's premier lifestyle fitness authority. We build custom-curated branches that represent luxury, security, and proven results, guiding a healthier and stronger next generation across the nation.
            </p>
          </div>

        </div>
      </section>

      {/* Separate Environment Detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center space-y-3 mb-12">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold">
            Guaranteed Timing Comfort
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Separate Gender Environments
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
            We provide structured shift splits that cater fully to privacy and focus constraints.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Ladies */}
          <div className="glass-panel p-6 sm:p-10 rounded-none relative overflow-hidden border border-[#ff1e1e]/15 space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-pink-950/40 border border-pink-500/20 text-pink-400 rounded-none text-xs font-mono">
                  🚺 Exclusive ladies
                </span>
                <span className="text-xs font-mono text-zinc-500">Mon - Sat</span>
              </div>
              <span className="text-xs text-emerald-500 uppercase tracking-widest font-mono font-bold">100% Private</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-black uppercase text-2xl text-white">Morning & Midday Privacy</h3>
              <p className="text-sm font-sans font-light text-gray-400 leading-relaxed">
                During the Ladies exclusive slot (10:00 AM - 03:00 PM), the entire 3rd-floor shopping center entrance is secured. The facility is operated by certified female strength mentors. No onlookers, total comfort, and targeted programs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-zinc-900/60 text-xs text-left">
              <div className="space-y-1">
                <span className="text-zinc-500 block">Trainer Duty</span>
                <span className="text-white font-medium block">Coach Sana Baloch</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-500 block">Locker Privacy</span>
                <span className="text-white font-medium block">Individual Allocation</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-500 block">Focus Courses</span>
                <span className="text-white font-medium block">Weight-Loss, Core & Tone</span>
              </div>
            </div>
          </div>

          {/* Gents */}
          <div className="glass-panel p-6 sm:p-10 rounded-none relative overflow-hidden border border-zinc-900 space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 text-[#ff1e1e] rounded-none text-xs font-mono">
                  🚹 Gents High-Caliber
                </span>
                <span className="text-xs font-mono text-zinc-500">Mon - Sat</span>
              </div>
              <span className="text-xs text-[#ff1e1e] uppercase tracking-widest font-mono font-bold">High Intensity</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-black uppercase text-2xl text-white">Afternoon & Late-Night Muscle</h3>
              <p className="text-sm font-sans font-light text-gray-400 leading-relaxed">
                Running from 04:00 PM to 11:30 PM, this slot features a high-charge motivational atmosphere. Designed for heavy lifters, student athletic programs, bodybuilding competitors, and muscle mass goals. Proactive spotters are always present.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-zinc-900/60 text-xs text-left">
              <div className="space-y-1">
                <span className="text-zinc-500 block">Trainer duty</span>
                <span className="text-white font-medium block">Sarfaraz & Coach Imran</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-500 block">Dumbbell rack</span>
                <span className="text-white font-medium block">Scales up to 50kg</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-500 block">Best for</span>
                <span className="text-white font-medium block">Strength & Hypertrophy</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA section */}
      <section className="text-center py-10 max-w-4xl mx-auto px-4">
        <div className="glass-panel p-8 sm:p-12 rounded-none space-y-6 border border-white/5">
          <span className="p-2 bg-red-950/40 border border-[#ff1e1e]/20 rounded-none text-xs font-mono text-[#ff1e1e] inline-block uppercase tracking-widest font-black">
            Start Your Premium Admission
          </span>
          <h2 className="font-display font-black uppercase text-3xl sm:text-4xl text-white">
            Claim Your Spot at The Royal Fitness Gym
          </h2>
          <p className="text-sm text-gray-400 font-sans max-w-lg mx-auto leading-relaxed">
            Fill out our quick query card. Our team will prepare a discount tier based on your age and student stats.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenInquiry}
              className="px-10 py-4 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 cursor-pointer"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
