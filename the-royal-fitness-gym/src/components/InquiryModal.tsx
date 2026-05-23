import { useState, useEffect, FormEvent } from 'react';
import { X, Send, Award, Sparkles, MessageSquareHeart } from 'lucide-react';
import { LOCAL_INFO } from '../data';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPlan?: string;
}

export default function InquiryModal({ isOpen, onClose, preselectedPlan = '' }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [genderSelection, setGenderSelection] = useState<'Male' | 'Female' | ''>('');
  const [packageSelected, setPackageSelected] = useState(preselectedPlan);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPlan) {
      setPackageSelected(preselectedPlan);
    }
  }, [preselectedPlan]);

  // Lock scroll background when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmitInquiry = (e: FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !genderSelection || !packageSelected) {
      alert("Please fill out all the mandatory fields.");
      return;
    }

    // Format highly structured WhatsApp message for the business
    const timingSlot = genderSelection === 'Female' 
      ? `Ladies Only Private block (${LOCAL_INFO.schedule.ladies.hours})`
      : `Gents Daily schedule (${LOCAL_INFO.schedule.gents.hours})`;

    const customText = `👑 ROYAL GYM INQUIRY 👑\n\n` + 
      `👤 Name: ${name}\n` +
      `📞 WhatsApp: ${phone}\n` +
      `🎂 Age: ${age || 'Not specified'}\n` +
      `🚻 Workout Sector: ${genderSelection}\n` +
      `⏰ Preference: ${timingSlot}\n` +
      `📦 Package Plan: ${packageSelected}\n` +
      `💬 Custom Goal: ${message || 'Wants full visual transformation'}\n\n` +
      `Please let me know how to start my membership!`;

    const encodedText = encodeURIComponent(customText);
    const whatsappRedirectUrl = `https://wa.me/923337571987?text=${encodedText}`;

    setSubmitted(true);

    // Keep state simple then open WhatsApp after 1.5 seconds delay
    setTimeout(() => {
      window.open(whatsappRedirectUrl, '_blank');
      onClose();
      setSubmitted(false);
      // reset fields
      setName('');
      setPhone('');
      setAge('');
      setGenderSelection('');
      setMessage('');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300 pointer-events-auto"
        onClick={onClose}
      />

      {/* Main dialog box */}
      <div className="relative w-full max-w-lg bg-[#0e0e0e] border border-[#ff1e1e]/40 rounded-none overflow-hidden shadow-[0_0_50px_rgba(255,30,30,0.15)] z-10 transition-all transform duration-300">
        
        {/* Red accent glowing top banner */}
        <div className="h-2 bg-gradient-to-r from-[#ff1e1e] to-red-800" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-none bg-zinc-900 border border-zinc-800 text-gray-400 hover:text-white hover:border-[#ff1e1e]/40 transition-all duration-200 cursor-pointer"
          aria-label="Close Inquiry Dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmitInquiry} className="p-6 md:p-8 space-y-5 text-left">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] flex items-center gap-1 font-black">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Sovereign Membership Setup
              </span>
              <h3 className="font-display font-black text-3xl text-white tracking-tight uppercase">
                Begin Your Journey
              </h3>
              <p className="text-xs text-gray-400 font-sans font-light text-left">
                Secure your slot at The Royal Fitness Gym. Submission automatically sets up a prioritised WhatsApp desk ticket.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Name */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Sarfaraz Junejo" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/20 transition-all duration-200"
                />
              </div>

              {/* Grid for phone and age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone / WhatsApp */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">WhatsApp Number *</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="e.g. 03337571987" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-zinc-900/60 border border-zinc-800 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/20 transition-all duration-200"
                  />
                </div>

                {/* Age */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Your Age</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 24" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-zinc-900/60 border border-zinc-800 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/20 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Gender and custom timing allotment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Workout Segment (Ladies / Gents timings) */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Your Gender Timings *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setGenderSelection('Male')}
                      className={`py-2 text-xs font-black rounded-none border transition-all duration-200 cursor-pointer ${genderSelection === 'Male' ? 'bg-[#ff1e1e] border-[#ff1e1e] text-white' : 'bg-zinc-900 border-zinc-800 text-gray-400 hover:text-white hover:border-zinc-700'}`}
                    >
                      Gents (4PM-11PM)
                    </button>
                    <button
                      type="button"
                      onClick={() => setGenderSelection('Female')}
                      className={`py-2 text-xs font-black rounded-none border transition-all duration-200 cursor-pointer ${genderSelection === 'Female' ? 'bg-[#ff1e1e] border-[#ff1e1e] text-white' : 'bg-zinc-900 border-zinc-800 text-gray-400 hover:text-white hover:border-zinc-700'}`}
                    >
                      Ladies (10AM-3PM)
                    </button>
                  </div>
                </div>

                {/* Intended Package */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Package Plan *</label>
                  <select
                    required
                    value={packageSelected}
                    onChange={(e) => setPackageSelected(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/20 transition-all duration-200 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select Plan</option>
                    <option value="Royal Standard Monthly (Rs 2,500)">Standard Monthly - 2,500 PKR</option>
                    <option value="Royal Elite VIP (Rs 6,500)">Elite VIP (3 Months) - 6,500 PKR</option>
                    <option value="Royal Platinum Sovereign (Rs 22,000)">Platinum Yearly - 22,000 PKR</option>
                    <option value="Personal Training Coaching (1-on-1)">1-on-1 Personal Trainer</option>
                  </select>
                </div>
              </div>

              {/* Optional goals/message */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Fitness Focus / Custom Message</label>
                <textarea 
                  rows={2}
                  placeholder="e.g. Lose 10kg, prepare for a competition, or ask about corporate student discount tiers..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/20 transition-all duration-200 resize-none"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#ff1e1e] to-red-700 hover:from-white hover:to-white hover:text-black text-white font-display font-black uppercase tracking-widest rounded-none shadow-lg shadow-red-900/30 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit via Instant WhatsApp
              </button>
            </div>
            
            {/* Security disclaimer */}
            <p className="text-[10px] text-center text-gray-500 font-light flex items-center justify-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Your details are exclusively formatted to open a private message window. Zero third-party cookies.
            </p>
          </form>
        ) : (
          /* Submission Succes State */
          <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center space-y-6">
            <div className="w-20 h-20 rounded-none bg-red-950/40 border border-[#ff1e1e]/30 flex items-center justify-center text-[#ff1e1e] animate-bounce relative">
              <div className="absolute inset-0 rounded-none bg-[#ff1e1e]/20 animate-ping" />
              <MessageSquareHeart className="w-10 h-10" />
            </div>
            
            <div className="space-y-2 text-center">
              <h3 className="font-display font-black text-3xl text-gradient tracking-tight uppercase">
                Generals, Stand Ready!
              </h3>
              <p className="text-sm font-sans text-gray-300 max-w-sm mx-auto leading-relaxed">
                We have prepared your customized fitness registration ticket. Opening WhatsApp now to sync directly with Coach Sarfaraz!
              </p>
            </div>

            <div className="p-4 bg-zinc-905 rounded-none border border-zinc-800 text-xs text-gray-400 font-mono tracking-wider max-w-sm space-y-1">
              <div className="text-white font-black uppercase">Ticket Verified in Larkana</div>
              <div>Please make sure standard WhatsApp is loaded on this device.</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
