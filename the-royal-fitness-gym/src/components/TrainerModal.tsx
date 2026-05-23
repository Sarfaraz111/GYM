import { useEffect } from 'react';
import { X, Calendar, CheckCircle, ShieldCheck, Dumbbell } from 'lucide-react';
import { Trainer } from '../types';

interface TrainerModalProps {
  trainer: Trainer | null;
  onClose: () => void;
}

export default function TrainerModal({ trainer, onClose }: TrainerModalProps) {
  // Disable background scrolling when open
  useEffect(() => {
    if (trainer) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [trainer]);

  if (!trainer) return null;

  const handleBookTrainer = () => {
    const customText = `👑 ROYAL FITNESS COACHING 👑\n\n` +
      `Hello Coach, I visited your trainer profile on the Royal Gym Larkana web portal.\n\n` +
      `🔥 Coach Requested: ${trainer.name}\n` +
      `💪 Specialty focus needed: ${trainer.specialties.join(', ')}\n` +
      `📅 Timing Preference: ${trainer.schedule}\n\n` +
      `I'd love to consult with you on my posture and get programmed. How do we start?`;

    const encodedText = encodeURIComponent(customText);
    const whatsappUrl = `https://wa.me/923337571987?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer pointer-events-auto"
        onClick={onClose}
      />

      {/* Main card panel */}
      <div className="relative w-full max-w-2xl bg-[#0e0e0e] border border-zinc-900 rounded-none overflow-hidden shadow-[0_0_50px_rgba(255,30,30,0.1)] z-10 flex flex-col md:flex-row text-left">
        
        {/* Absolute red accent block */}
        <div className="absolute top-0 left-0 w-2.5 h-full bg-[#ff1e1e]" />

        {/* Closing Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-none bg-zinc-900/90 border border-zinc-800 text-gray-400 hover:text-white hover:border-red-500/40 transition-all duration-200 z-20 cursor-pointer"
          aria-label="Close Trainer Profile"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Profile Image Section */}
        <div className="w-full md:w-5/12 h-[240px] md:h-auto min-h-[300px] relative">
          <img 
            src={trainer.image} 
            alt={trainer.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Edge shadow overlay */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-transparent to-transparent" />
          
          {/* Localized Schedule Allotment overlay */}
          <div className="absolute bottom-4 left-6 right-4 p-3 bg-black/85 border border-zinc-800 rounded-none">
            <div className="flex items-center gap-1.5 text-xs text-gray-300 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#ff1e1e]" />
              <span>Shift: {trainer.schedule}</span>
            </div>
          </div>
        </div>

        {/* Profile details section */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between space-y-6 text-left">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-black">
                Elite Force Personnel
              </span>
              <h3 className="font-display font-black text-3xl text-white tracking-tight uppercase mt-0.5">
                {trainer.name}
              </h3>
              <p className="text-sm text-zinc-500 font-sans mt-1 uppercase tracking-wider">
                {trainer.role}
              </p>
            </div>

            {/* Quick bio paragraph */}
            <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed text-left">
              {trainer.bio}
            </p>

            {/* Core Specialties */}
            <div className="space-y-2">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block">Specialties</span>
              <div className="flex flex-wrap gap-1.5">
                {trainer.specialties.map((specialty, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] sm:text-xs font-black px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-white rounded-none flex items-center gap-1 uppercase tracking-wider"
                  >
                    <Dumbbell className="w-3 h-3 text-[#ff1e1e]" />
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            {/* Academic Credentials/Certifications */}
            <div className="space-y-2">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block">Credentials</span>
              <div className="space-y-1.5 text-left">
                {trainer.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-light">
                    <CheckCircle className="w-4 h-4 text-[#ff1e1e] shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Call-to-action details */}
          <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-mono text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Experience: {trainer.experience}</span>
            </div>
            
            <button
              onClick={handleBookTrainer}
              className="w-full sm:w-auto px-5 py-3 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition-all duration-300 shadow-md cursor-pointer"
            >
              Consult Coach
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
