import { Shield, Sparkles, Flame, Clock, Users, ArrowRight, Activity, MapPin, KeyRound, Award } from 'lucide-react';
import { LOCAL_INFO, SERVICES, TRANSFORMATIONS, TRAINERS } from '../../data';
import StatsSection from '../StatsCounter';
import BeforeAfterSlider from '../BeforeAfterSlider';
import Testimonials from '../Testimonials';
import BMICalculator from '../BMICalculator';

interface HomeViewProps {
  onOpenInquiry: (planName?: string) => void;
  onNavigate: (viewId: string) => void;
  onOpenTrainerDetails: (trainerId: string) => void;
}

export default function HomeView({ onOpenInquiry, onNavigate, onOpenTrainerDetails }: HomeViewProps) {
  return (
    <div className="space-y-16 md:space-y-24">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
        
        {/* Cinematic dark fitness backdrop overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1600" 
            alt="The Royal Fitness Gym Larkana" 
            className="w-full h-full object-cover object-center scale-103 filter brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          {/* Glowing gradients for rich red atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/60 to-transparent" />
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#ff1e1e]/5 rounded-full blur-[180px] pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#ff1e1e]/5 rounded-full blur-[140px] pointer-events-none" />
        </div>

        {/* Content container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col justify-center space-y-8 text-center md:text-left">
          
          {/* Localized Active Indicator Tag */}
          <div className="inline-flex items-center gap-2 self-center md:self-start px-3.5 py-1.5 rounded-none bg-zinc-950/80 border border-zinc-900 text-[10px] md:text-xs font-mono font-bold tracking-widest text-gray-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>BEST GYM IN LARKANA, SINDH</span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <div className="mb-2 inline-flex items-center gap-2 self-center md:self-start">
              <div className="w-12 h-[2 tracking-[0.4em] bg-[#ff1e1e] h-[1px]"></div>
              <span className="text-[#ff1e1e] text-xs font-black uppercase tracking-[0.4em]">Larkana's Elite Fitness Hub</span>
            </div>
            
            <h1 className="font-display text-[50px] sm:text-[75px] md:text-[90px] lg:text-[105px] leading-[0.85] font-black uppercase italic tracking-tighter mb-4 text-white">
              Transform <br />
              Your <span className="text-outline px-2 border-t border-b border-[#ff1e1e]/40">Body</span> <br />
              <span className="text-[#ff1e1e]">Transform</span> Life
            </h1>
            
            <p className="font-sans text-xs sm:text-sm md:text-base text-gray-400 font-light max-w-xl leading-relaxed mt-4">
              Experience Larkana’s most premium fitness destination. World-class equipment, certified personal trainers, and a high-performance atmosphere designed for champions.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
            <button
              onClick={() => onOpenInquiry()}
              className="w-full sm:w-auto px-10 py-4 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition-all duration-300 flex items-center justify-center gap-2"
            >
              Start Membership
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={LOCAL_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 flex items-center justify-center gap-2 backdrop-blur-md"
            >
              WhatsApp Inquiry
            </a>
          </div>

          {/* Direct Features Highlight badge lists */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-8 border-t border-zinc-900/60 max-w-5xl">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-zinc-900 border border-zinc-800 text-[#ff1e1e] shrink-0 rounded-none">
                <KeyRound className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Female Private timing</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-zinc-900 border border-zinc-800 text-[#ff1e1e] shrink-0 rounded-none">
                <Award className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Certified Coaches</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-zinc-900 border border-zinc-800 text-[#ff1e1e] shrink-0 rounded-none">
                <Clock className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">4:00 PM - 11:30 PM Gents</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-zinc-900 border border-zinc-800 text-[#ff1e1e] shrink-0 rounded-none">
                <Flame className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Heavy Caliber Rigs</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CORE STATISTICS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StatsSection />
      </section>

      {/* 3. WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center space-y-3 mb-12">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold">
            The Royal Sovereign Advantage
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Our Elite Fitness Environment
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
            We don't offer generic gym floors. We provide a luxury fitness ecosystem featuring unmatched benefits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 sm:p-8 rounded-none space-y-4 hover:border-[#ff1e1e]/40 transition-all duration-300">
            <div className="p-3 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 text-[#ff1e1e] rounded-none w-fit">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Separate Ladies Hours</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              100% private, highly secure environment for female athletes from 10:00 AM to 03:00 PM. Directly coached and supervised by Coach Sana Baloch with absolute entry restrictions.
            </p>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-none space-y-4 hover:border-[#ff1e1e]/40 transition-all duration-300">
            <div className="p-3 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 text-[#ff1e1e] rounded-none w-fit">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Imported Heavy Machines</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              Dumbbells scaling up to 50kg, certified competition-standard plate loaded benches, linear smooth cable machines, stepmills, and heavy duty safety squat bar setups.
            </p>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-none space-y-4 hover:border-[#ff1e1e]/40 transition-all duration-300">
            <div className="p-3 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 text-[#ff1e1e] rounded-none w-fit">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Pakistan-Adapted Nutrition</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              We skip expensive imported groceries and design result-proven macronutrient menus utilizing affordable Pakistani foods: whole wheat roti, beef daal, local eggs, milk, and seasonal items.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SEPARATE HORIZON DISPLAY BANNER LOCAL */}
      <section className="relative py-16 md:py-24 bg-[#080808] border-y border-zinc-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200" 
            alt="Gym Area Gents" 
            className="w-full h-full object-cover opacity-5"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-950/40 border border-[#ff1e1e]/20 rounded-none text-xs font-mono font-medium text-[#ff1e1e]">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              Real Transformations
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight leading-none">
              Witness the Royal <br />
              Before-After Power
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light font-sans">
              These are not fake corporate stock models. Ahmad and Bilal are actual Larkana community members who worked directly with our coaching team, calculated their plate targets, and stayed committed. Drag the interactive line below left and right!
            </p>
            <div className="pt-2">
              <button 
                onClick={() => onNavigate('gallery')}
                className="px-6 py-3.5 rounded-none border border-zinc-800 text-xs text-white font-display font-black uppercase tracking-widest hover:border-[#ff1e1e]/40 hover:bg-white hover:text-black transition duration-300 flex items-center gap-2 cursor-pointer"
              >
                View More Transformation Stories
                <ArrowRight className="w-3.5 h-3.5 text-[#ff1e1e]" />
              </button>
            </div>
          </div>

          {/* Interactive BEFORE-AFTER slider panel */}
          <div className="w-full bg-[#0d0d0d]/80 border border-zinc-900/60 p-4 rounded-none">
            <BeforeAfterSlider transformation={TRANSFORMATIONS[0]} />
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BMI CALCULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold">
              Fitness Intelligence
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              Test Your Body Mass Ratio
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans font-light">
              Use this real-time system to discover your metabolic index state instantly. The tool recommends direct workout models and local Pakistani eating blueprints.
            </p>

            <div className="p-4 bg-zinc-950/80 rounded-none border border-zinc-900 space-y-2 text-xs">
              <div className="text-white font-black uppercase font-display tracking-wider">Special Notice</div>
              <p className="text-gray-500 font-light font-sans">
                Bring your calculated BMI screenshot to the front desk to claim an exclusive personal schedule blueprint.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BMICalculator />
          </div>

        </div>
      </section>

      {/* 5.5 ELITE TRAINERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="gym-trainers">
        <div className="text-center space-y-3 mb-12">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
            Certified Instructors
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Meet Our Elite Coaches
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
            Our mentors are certified in structural posture integrity, heavy powerlifting dynamics, rapid fat-loss protocols, and specialized private ladies coaching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map((trainer) => (
            <div 
              key={trainer.id}
              className="glass-panel rounded-none overflow-hidden group hover:border-[#ff1e1e]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="h-[280px] relative overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 filter brightness-[0.75]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Visual dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent opacity-90" />
                
                {/* Experience designation */}
                <div className="absolute top-4 right-4 bg-black/80 border border-zinc-800 text-gray-300 font-mono text-[10px] uppercase font-bold py-1 px-2.5 rounded-none">
                  {trainer.experience.split(' ')[0]} EXP
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display font-black text-xl text-white group-hover:text-[#ff1e1e] transition-colors leading-tight uppercase">
                    {trainer.name}
                  </h3>
                  <span className="text-xs text-gray-500 font-mono block mt-1 uppercase tracking-wider">
                    {trainer.role}
                  </span>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed font-light font-sans line-clamp-3">
                  {trainer.bio}
                </p>

                <div className="pt-4 border-t border-zinc-900/60 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#ff1e1e] font-mono uppercase tracking-widest font-bold">
                    ⏱ {trainer.schedule.split(' ')[0]} Shift
                  </span>
                  
                  <button 
                    onClick={() => onOpenTrainerDetails(trainer.id)}
                    className="px-5 py-2.5 bg-zinc-900 hover:bg-[#ff1e1e] border border-zinc-800 hover:border-[#ff1e1e] text-white font-display text-[10px] font-black uppercase tracking-wider rounded-none transition duration-300 cursor-pointer"
                  >
                    Credentials
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold">
            Customer Commendations
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Loved By Local Athletes
          </h2>
        </div>

        <Testimonials />
      </section>

      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="glass-panel p-6 md:p-10 rounded-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-white/5 bg-[#111] relative overflow-hidden">
          
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gradient uppercase tracking-tight">
              Visit Our Main Arena Today
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              We are situated precisely on the 3rd Floor of the legendary Junid Shopping Center J, Main Station Road, directly opposite the active Taxi Stand in Larkana. Safe bike parking, easy lift access, and continuous filtration security.
            </p>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-gray-300 font-sans font-light">
                <MapPin className="w-4 h-4 text-[#ff1e1e] shrink-0" />
                <span>Opposite Taxi Stand, Larkana, Sindh, Pakistan</span>
              </div>
              <span className="block text-[10px] text-gray-400 font-mono ml-6 uppercase">
                Plus Code: <span className="text-white font-bold">{LOCAL_INFO.locationCode}</span>
              </span>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 bg-zinc-900 border border-zinc-800 hover:border-[#ff1e1e]/40 rounded-none text-xs font-display font-black text-white hover:bg-white hover:text-black uppercase tracking-widest transition duration-300 cursor-pointer"
              >
                Get Full Driving Directions
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 h-[250px] md:h-[320px] rounded-none overflow-hidden border border-zinc-900">
            <iframe 
              src={LOCAL_INFO.mapsEmbedUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="The Royal Fitness Gym Larkana Google Maps Location"
            />
          </div>

        </div>
      </section>

    </div>
  );
}
