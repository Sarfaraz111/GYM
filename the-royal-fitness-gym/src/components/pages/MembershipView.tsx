import { Check, ShieldCheck, Heart, Crown, ArrowRight } from 'lucide-react';
import { PRICING_PLANS } from '../../data';
import PricingComparison from '../PricingComparison';

interface MembershipViewProps {
  onOpenInquiry: (planName?: string) => void;
}

export default function MembershipView({ onOpenInquiry }: MembershipViewProps) {
  return (
    <div className="space-y-16 md:space-y-24 py-12">
      
      {/* Page Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto pt-12">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
          Affordable Admissions & Packages
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          Choose Your <span className="text-gradient">Royal Tier</span>
        </h1>
        <p className="text-xs sm:text-base text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
          We offer flexible membership tiers, saving options for students, and top-tier value bundles. No hidden signup fees or contracts.
        </p>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.id}
              className="glass-panel rounded-none p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 group hover:border-[#ff1e1e]/40 border"
              style={{ 
                background: plan.color,
                boxShadow: plan.popular ? '0 15px 40px -15px rgba(255, 30, 30, 0.25)' : 'none',
                borderColor: plan.popular ? 'rgba(255, 30, 30, 0.4)' : 'rgba(255, 255, 255, 0.05)'
              }}
            >
              {/* Highlight badge for popular quarterly package */}
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-600 to-[#ff1e1e] px-3 py-1 rounded-none text-[10px] font-display font-black uppercase tracking-widest text-white shadow-md">
                  Most Popular
                </div>
              )}

              {/* Package Header */}
              <div className="space-y-4">
                <span className="text-xs font-mono text-zinc-500 uppercase font-black tracking-widest block">
                  {plan.id} Plan
                </span>
                <h3 className="font-display font-black text-2xl text-white group-hover:text-[#ff1e1e] transition-colors uppercase leading-none">
                  {plan.name}
                </h3>
                
                {/* Price Label */}
                <div className="flex items-baseline gap-1 pt-2">
                  <span className="text-sm font-sans font-semibold text-gray-400">PKR</span>
                  <span className="text-5xl font-display font-black text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs text-gray-500 font-sans">
                    / {plan.period}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3.5 my-8 flex-1">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 font-light font-sans">
                    <Check className="w-4 h-4 text-[#ff1e1e] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Button triggering InquiryModal */}
              <button
                onClick={() => onOpenInquiry(plan.name)}
                className={`w-full py-4 text-xs font-display font-black uppercase tracking-widest rounded-none transition duration-300 flex items-center justify-center gap-2 cursor-pointer ${plan.popular ? 'bg-[#ff1e1e] hover:bg-white hover:text-black text-white shadow-lg' : 'bg-zinc-900 hover:bg-white hover:text-black text-white border border-zinc-800'}`}
              >
                Inquire & Book Plan
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* Interactive Pricing Comparison Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center space-y-3 mb-12">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold">
            Fine-grained comparative matrix
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Feature Comparison Grid
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
            Review side-by-side details of what features are allowed on our standard monthly renewal versus VIP tiers.
          </p>
        </div>

        <PricingComparison />
      </section>

      {/* Special Student and Family Localized offer banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="glass-panel p-8 md:p-12 rounded-none relative overflow-hidden bg-[#111] border border-white/5">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#ff1e1e]/10 to-transparent rounded-bl-none pointer-events-none" />
          
          <div className="max-w-3xl space-y-4 text-left">
            <div className="inline-flex items-center gap-1 bg-red-950/40 border border-[#ff1e1e]/20 px-2.5 py-1 rounded-none text-[10px] font-mono text-[#ff1e1e]">
              <Crown className="w-3.5 h-3.5 animate-pulse" />
              LARKANA CAMPUS SPECIAL
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
              Are you a local Larkana student or corporate branch team?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-light">
              We highly value education and healthy workforce vitality. Bring your valid Student ID card from Chandka Medical College, QUEST Larkana, SZABIST, or any local college to the admission desk to claim an <strong>exclusive 10% instant scholarship discount</strong> on our 3-Month package!
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenInquiry('Larkana Student Discount Tier')}
                className="px-8 py-4 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 cursor-pointer"
              >
                Inquire For Student Deal
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
