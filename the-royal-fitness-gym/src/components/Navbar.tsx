import { useState, useEffect } from 'react';
import { Menu, X, Crown, PhoneCall, MessageCircle } from 'lucide-react';
import { LOCAL_INFO } from '../data';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  onOpenInquiry: () => void;
}

export default function Navbar({ activeView, setActiveView, onOpenInquiry }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'membership', label: 'Membership' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  // Handle transparent to blurred black background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (viewId: string) => {
    setActiveView(viewId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header 
        id="royal-main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${isScrolled ? 'bg-black/90 backdrop-blur-md border-zinc-900 py-3' : 'bg-transparent border-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Emblem Link */}
            <div 
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer group animate-fadeIn"
            >
              <div className="w-10 h-10 bg-[#ff1e1e] flex items-center justify-center font-black text-xl italic transition-transform duration-300 group-hover:scale-105">
                R
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-2xl tracking-tighter uppercase leading-none text-white group-hover:text-[#ff1e1e] transition-colors">
                  THE ROYAL<span className="text-[#ff1e1e]">.</span>
                </span>
                <span className="font-mono text-[9px] font-bold text-[#ff1e1e] tracking-[0.2em] leading-none mt-0.5">
                  LARKANA'S ELITE
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link Toggles */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`font-display text-xs font-black uppercase tracking-[0.2em] transition-all relative py-2 cursor-pointer ${isActive ? 'text-[#ff1e1e]' : 'text-gray-300 hover:text-white'}`}
                  >
                    {item.label}
                    {/* Active highlight underlined bar */}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff1e1e]" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Action CTAs Gents/Ladies timings highlight */}
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href={LOCAL_INFO.callUrl}
                className="p-3 bg-zinc-900 border border-zinc-800 text-gray-300 hover:text-white hover:border-[#ff1e1e]/40 transition rounded-none"
                title="Call Gym Dispatcher"
              >
                <PhoneCall className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenInquiry}
                className="px-6 py-3 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 cursor-pointer"
              >
                Join Now
              </button>
            </div>

            {/* Hamburger Icon Trigger */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={onOpenInquiry}
                className="px-4 py-2 bg-[#ff1e1e] hover:bg-red-700 text-white font-display text-[10px] font-black uppercase tracking-wider rounded-none transition"
              >
                Join
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 bg-zinc-900 border border-zinc-800 text-gray-300 hover:text-white focus:outline-none transition-all cursor-pointer rounded-none"
                aria-expanded={isOpen}
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-b border-zinc-900 py-6 px-4 space-y-4 animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full text-left py-2 font-display text-base font-semibold uppercase tracking-wider transition-colors cursor-pointer ${isActive ? 'text-[#ff1e1e] pl-2 border-l-2 border-[#ff1e1e]' : 'text-gray-400 pl-0 hover:text-white'}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Quick Timing blocks for locals inside mobile menu */}
            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-none text-[11px] font-mono space-y-1">
              <div className="text-[#ff1e1e] font-black uppercase tracking-wider">Separate Shift Schedules</div>
              <div className="text-gray-400">🚺 Ladies: {LOCAL_INFO.schedule.ladies.hours}</div>
              <div className="text-gray-400">🚹 Gents: {LOCAL_INFO.schedule.gents.hours}</div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a 
                href={LOCAL_INFO.callUrl}
                className="flex items-center justify-center gap-1.5 py-3 rounded-none bg-zinc-900 border border-zinc-800 text-gray-300 hover:text-white text-xs font-black uppercase tracking-widest"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#ff1e1e]" />
                Call Desk
              </a>
              <a 
                href={LOCAL_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 rounded-none bg-emerald-950 border border-emerald-900/60 text-emerald-400 hover:text-white text-xs font-black uppercase tracking-widest"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
