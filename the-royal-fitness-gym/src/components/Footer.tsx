import { Crown, Mail, Phone, MapPin, MessageSquare, ShieldCheck, Dumbbell, Instagram, Youtube, Facebook } from 'lucide-react';
import { LOCAL_INFO } from '../data';

interface FooterProps {
  onNavigate: (viewId: string) => void;
  onOpenInquiry: () => void;
}

export default function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  const handlePageClick = (id: string) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="royal-gym-footer" className="bg-[#050505] border-t border-zinc-900 text-gray-400">
      
      {/* Upper Newsletter/Call-to-Action section */}
      <div className="border-b border-zinc-900 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display font-black text-2xl md:text-3xl text-white tracking-widest uppercase">
              Ready to claim your luxury fitness standard?
            </h4>
            <p className="text-xs md:text-sm text-gray-400 font-sans font-light">
              Visit us today for a free session voucher and personalized body scan.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenInquiry}
              className="px-6 py-3 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 cursor-pointer"
            >
              Get Free Pass
            </button>
            <a
              href={LOCAL_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid structure */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand & Mission Statement */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-[#ff1e1e] rounded-none">
              <Crown className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-black text-lg text-white uppercase tracking-tight">
              THE ROYAL <span className="text-[#ff1e1e]">GYM</span>
            </span>
          </div>
          
          <p className="text-xs leading-relaxed text-gray-500 font-light text-left">
            We are dedicated to establishing international physical training culture in Larkana, Sindh. Real heavy equipment, absolute scheduling privacy, and qualified coaching mentors.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-zinc-950 border border-zinc-900 rounded-none text-gray-400 hover:text-[#ff1e1e] hover:border-[#ff1e1e]/30 transition"
              aria-label="Follow us on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-zinc-950 border border-zinc-900 rounded-none text-gray-400 hover:text-[#ff1e1e] hover:border-[#ff1e1e]/30 transition"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-zinc-950 border border-zinc-900 rounded-none text-gray-400 hover:text-[#ff1e1e] hover:border-[#ff1e1e]/30 transition"
              aria-label="Follow us on Youtube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick links list */}
        <div className="space-y-4">
          <h5 className="font-display text-xs font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            Gym Explore Tiers
          </h5>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => handlePageClick('home')} className="hover:text-white transition hover:translate-x-1 cursor-pointer">
                Home Arena
              </button>
            </li>
            <li>
              <button onClick={() => handlePageClick('about')} className="hover:text-white transition hover:translate-x-1 cursor-pointer">
                About Our Legacy
              </button>
            </li>
            <li>
              <button onClick={() => handlePageClick('services')} className="hover:text-white transition hover:translate-x-1 cursor-pointer">
                Specialized Training
              </button>
            </li>
            <li>
              <button onClick={() => handlePageClick('membership')} className="hover:text-white transition hover:translate-x-1 cursor-pointer">
                Admissions & Pricing
              </button>
            </li>
            <li>
              <button onClick={() => handlePageClick('gallery')} className="hover:text-white transition hover:translate-x-1 cursor-pointer">
                Transformation Gallery
              </button>
            </li>
            <li>
              <button onClick={() => handlePageClick('contact')} className="hover:text-white transition hover:translate-x-1 cursor-pointer">
                Hours & Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Localized Timings / Private Slots */}
        <div className="space-y-4">
          <h5 className="font-display text-xs font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            Private Shift Timings
          </h5>
          <div className="space-y-3 font-sans text-xs">
            {/* Gents */}
            <div className="space-y-1">
              <div className="text-white font-medium flex items-center gap-1">
                <Dumbbell className="w-3.5 h-3.5 text-[#ff1e1e]" />
                🚹 Gents Elite Training
              </div>
              <div className="text-gray-500 font-mono pl-4.5">{LOCAL_INFO.schedule.gents.hours}</div>
              <div className="text-[10px] text-gray-500 pl-4.5">{LOCAL_INFO.schedule.gents.days}</div>
            </div>

            {/* Ladies */}
            <div className="space-y-1 border-t border-zinc-950 pt-2">
              <div className="text-white font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#ff1e1e]" />
                🚺 Ladies Private Block
              </div>
              <div className="text-gray-500 font-mono pl-4.5">{LOCAL_INFO.schedule.ladies.hours}</div>
              <div className="text-[10px] text-gray-500 pl-4.5">{LOCAL_INFO.schedule.ladies.days}</div>
            </div>
            
            <p className="text-[10px] text-zinc-600 pl-4.5 leading-tight italic">
              * Note: {LOCAL_INFO.schedule.sunday}
            </p>
          </div>
        </div>

        {/* Contact Details & Location */}
        <div className="space-y-4">
          <h5 className="font-display text-xs font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            Headquarters & Location
          </h5>
          <ul className="space-y-3 font-sans text-xs text-gray-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#ff1e1e] shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                {LOCAL_INFO.address}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#ff1e1e] shrink-0" />
              <a href={LOCAL_INFO.callUrl} className="hover:text-white transition font-mono">
                {LOCAL_INFO.phoneFormatted}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#ff1e1e] shrink-0" />
              <span className="font-mono">royalfitnesslk@gmail.com</span>
            </li>
            
            {/* Map Plus Code */}
            <li className="pt-2 border-t border-zinc-950 text-[10px] text-gray-500">
              Google Plus Location Code: <br />
              <span className="font-mono text-white select-all">{LOCAL_INFO.locationCode}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* SEO organic tags & Copyright footer */}
      <div className="border-t border-zinc-950 bg-[#030303] py-6 text-center text-[10px] text-gray-600 sm:flex sm:items-center sm:justify-between sm:px-8 max-w-7xl mx-auto">
        <div className="space-y-1 text-center sm:text-left">
          <p>© {new Date().getFullYear()} The Royal Fitness Gym. Larkana, Pakistan. All Rights Reserved.</p>
          <p className="text-[9px] font-mono text-zinc-700">
            Certified Best Gym in Larkana · Luxury Bodybuilding Center · Certified Women Fitness Programs Sindh
          </p>
        </div>
        <div className="mt-2 sm:mt-0 flex justify-center gap-4 text-gray-500">
          <a href="#gym-faqs" className="hover:text-gray-400 transition">FAQ</a>
          <span>·</span>
          <button onClick={onOpenInquiry} className="hover:text-gray-400 transition cursor-pointer">Admissions</button>
          <span>·</span>
          <a href="#stats-section" className="hover:text-gray-400 transition">Gym Statistics</a>
        </div>
      </div>

    </footer>
  );
}
