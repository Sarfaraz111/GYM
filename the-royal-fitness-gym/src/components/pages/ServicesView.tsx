import { Dumbbell, Flame, Sparkles, Crown, Apple, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data';

interface ServicesViewProps {
  onOpenInquiry: (serviceName?: string) => void;
}

export default function ServicesView({ onOpenInquiry }: ServicesViewProps) {
  
  // Custom mapping of dynamic icon strings to actual Lucide component widgets
  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Dumbbell':
        return <Dumbbell className={className} />;
      case 'Flame':
        return <Flame className={className} />;
      case 'Sparkles':
        return <Sparkles className={className} />;
      case 'Crown':
        return <Crown className={className} />;
      case 'Apple':
        return <Apple className={className} />;
      case 'TrendingUp':
        return <TrendingUp className={className} />;
      default:
        return <Dumbbell className={className} />;
    }
  };

  return (
    <div className="space-y-16 md:space-y-24 py-12">
      
      {/* Services Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto pt-12">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
          Our Disciplines & Classes
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          Elite <span className="text-gradient">Training Systems</span>
        </h1>
        <p className="text-xs sm:text-base text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
          We combine cutting-edge biomechanics with old-school training principles to give Larkana athletes the ultimate results.
        </p>
      </section>

      {/* Services Cards Grid Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="glass-panel rounded-none overflow-hidden flex flex-col justify-between group hover:border-[#ff1e1e]/40 transition-all duration-300 relative border border-white/5"
            >
              
              {/* Card visual banner image */}
              <div className="h-[200px] relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dark overlay inside card visual */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] to-transparent" />
                
                {/* Dynamic Icon over the card image corner */}
                <div className="absolute top-4 left-4 p-3 bg-black/95 border border-[#ff1e1e]/25 rounded-none text-[#ff1e1e] shadow-lg">
                  {renderIcon(service.iconName, "w-5 h-5")}
                </div>
              </div>

              {/* Card textual info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display font-black text-xl sm:text-2xl text-white group-hover:text-[#ff1e1e] transition-colors leading-tight uppercase">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights Bullet block */}
                  <div className="space-y-2 pt-2">
                    {service.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-300 font-light font-sans">
                        <CheckCircle className="w-3.5 h-3.5 text-[#ff1e1e] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Button triggers InquiryModal */}
                <div className="pt-4 border-t border-zinc-900/60">
                  <button
                    onClick={() => onOpenInquiry(`Personal Training Coaching (1-on-1)`)}
                    className="w-full py-3.5 bg-zinc-900 hover:bg-white hover:text-black border border-zinc-800 text-white font-display text-[10px] font-black uppercase tracking-widest rounded-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Inquire For Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Specialty callout banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="glass-panel p-8 sm:p-12 rounded-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#111] border border-white/5 relative overflow-hidden">
          
          <div className="lg:col-span-8 space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold">
              Personalized Athletic Architecture
            </span>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
              Looking for direct 1-on-1 Gents or Ladies Coaching?
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans font-light">
              We provide highly specific coaching programs where our senior trainers chart every single meal, program every compound load, and supervise your workout posture live throughout the month. Secure your VIP coaching slots today.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <button
              onClick={() => onOpenInquiry(`Personal Training Coaching (1-on-1)`)}
              className="px-8 py-4 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 shadow-md cursor-pointer"
            >
              Consult a Head Coach
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
