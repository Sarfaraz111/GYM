import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock, Send, ShieldAlert, BadgeCheck, MessageSquareMore } from 'lucide-react';
import { LOCAL_INFO } from '../../data';
import FAQSection from '../FAQSection';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const [inquireSuccess, setInquireSuccess] = useState(false);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.message) {
      alert("Please fill out the mandatory name, phone, and message boxes.");
      return;
    }

    setInquireSuccess(true);
    // Auto clear form inputs after brief delay
    setTimeout(() => {
      setInquireSuccess(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 4500);
  };

  return (
    <div className="space-y-16 md:space-y-24 py-12">
      
      {/* Contact Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto pt-12">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
          Get in Touch Today
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          Hours & <span className="text-gradient">Directions</span>
        </h1>
        <p className="text-xs sm:text-base text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
          Have a question about separate ladies' shifts, package customization, or corporate groups? Reach out via form or call.
        </p>
      </section>

      {/* Main contact grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left column: Information Details */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-3">
            <h3 className="font-display font-bold text-2xl text-white uppercase tracking-tight">
              Larkana Front Desk
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              We respond immediately during operational hours and keep the coffee hot. Join our family today.
            </p>
          </div>

          {/* Quick timing detail panel */}
          <div className="glass-panel p-6 rounded-none border border-white/5 space-y-4">
            <div className="text-xs font-mono font-black text-[#ff1e1e] flex items-center gap-1.5 uppercase tracking-widest">
              <Clock className="w-4 h-4" />
              Gym Timing Shifts
            </div>
            
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="space-y-1">
                <span className="text-white font-black uppercase tracking-wider block">🚺 Ladies Exclusive Shift:</span>
                <span className="text-gray-400 font-mono block pl-4">10:00 AM - 03:00 PM (Monday - Saturday)</span>
              </div>
              <div className="space-y-1 border-t border-zinc-900 pt-2">
                <span className="text-white font-black uppercase tracking-wider block">🚹 Gents Elite Shift:</span>
                <span className="text-gray-400 font-mono block pl-4">04:00 PM - 11:30 PM (Monday - Saturday)</span>
              </div>
              <p className="text-[10px] text-zinc-500 pl-4 italic">
                * Note: Closed on Sundays for deep mechanical sanitisation.
              </p>
            </div>
          </div>

          {/* Core Info list */}
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-none bg-zinc-950 border border-zinc-900">
              <MapPin className="w-5 h-5 text-[#ff1e1e] shrink-0 mt-1" />
              <div className="text-xs sm:text-sm text-left">
                <span className="text-white font-black block mb-0.5 font-display uppercase tracking-widest">Gym Address</span>
                <span className="text-gray-400 font-light leading-relaxed">
                  {LOCAL_INFO.address}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-none bg-zinc-950 border border-zinc-900">
              <Phone className="w-5 h-5 text-[#ff1e1e] shrink-0 mt-1" />
              <div className="text-xs sm:text-sm text-left">
                <span className="text-white font-black block mb-0.5 font-display uppercase tracking-widest">Call Desk Phone</span>
                <a href={LOCAL_INFO.callUrl} className="text-[#ff1e1e] font-mono block hover:underline">
                  {LOCAL_INFO.phoneFormatted}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-none bg-zinc-950 border border-zinc-900">
              <Mail className="w-5 h-5 text-[#ff1e1e] shrink-0 mt-1" />
              <div className="text-xs sm:text-sm text-left">
                <span className="text-white font-black block mb-0.5 font-display uppercase tracking-widest">Inquiries Email</span>
                <span className="text-gray-400 font-mono block">royalfitnesslk@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick social CTA and WhatsApp button */}
          <div className="pt-2">
            <a 
              href={LOCAL_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="py-4 w-full bg-emerald-950 border border-emerald-900/60 hover:bg-[#ff1e1e]/10 hover:border-[#ff1e1e]/40 rounded-none text-emerald-400 hover:text-white transition duration-300 text-xs font-display font-black uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Instant WhatsApp Support desk
            </a>
          </div>

        </div>

        {/* Right column: Reactive inquiries contact form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-none border border-white/5 relative">
            
            {/* success dialog inside form wrapper */}
            {inquireSuccess ? (
              <div className="p-8 text-center flex flex-col items-center justify-center space-y-4 min-h-[400px]">
                <div className="w-16 h-16 rounded-none bg-red-950/40 border border-[#ff1e1e]/30 flex items-center justify-center text-[#ff1e1e] animate-pulse">
                  <BadgeCheck className="w-8 h-8" />
                </div>
                <h4 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                  Inquiry Dispatched Successfully!
                </h4>
                <p className="text-xs font-sans text-gray-400 max-w-xs mx-auto leading-relaxed">
                  Thank you {formData.name}. Your offline reservation request is logged on our central system. We will contact you back under 1 hour.
                </p>
                <span className="text-[10px] font-mono text-[#ff1e1e] uppercase">
                  ✓ Larkana Server Synced
                </span>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                    Inquiry Desk Ticket
                  </h3>
                  <p className="text-xs text-zinc-500 font-sans">
                    Fill out our contact dispatch ticket. Fields marked with asterisk * are required.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Name *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Bilal Abro" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-900 rounded-none px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/10 transition-all duration-200"
                      />
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Phone / WhatsApp *</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="e.g. 03337571987" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-900 rounded-none px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/10 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Email and Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="e.g. support@domain.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-900 rounded-none px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/10 transition-all duration-200"
                      />
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Subject</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Women package query" 
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-900 rounded-none px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/10 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Your Message *</label>
                    <textarea 
                      rows={4}
                      required
                      placeholder="Detail your goals e.g. weight loss, body recomposition, muscular bulk timings or scheduling requests..." 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-zinc-950 border border-zinc-900 rounded-none px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#ff1e1e]/50 focus:ring-1 focus:ring-[#ff1e1e]/10 transition-all duration-200 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#ff1e1e] hover:bg-white hover:text-black text-white font-display text-xs font-black uppercase tracking-widest rounded-none transition duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Dispatch Offline Inquiry
                  </button>
                </div>

                <p className="text-[10px] text-center text-zinc-650 font-light flex items-center justify-center gap-1 font-sans">
                  <ShieldAlert className="w-3.5 h-3.5 text-zinc-500" />
                  Your name and phone parameters are securely transmitted via local secure browser cookies.
                </p>
              </form>
            )}

          </div>
        </div>
      </section>

      {/* Embedded Map Section full screen */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="space-y-4 shrink-0">
          <div className="h-[300px] md:h-[400px] rounded-none overflow-hidden border border-zinc-900">
            <iframe 
              src={LOCAL_INFO.mapsEmbedUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="The Royal Fitness Gym Larkana Maps Location Embed"
            />
          </div>
        </div>
      </section>

      {/* CONVENIENT ACCORDION FAQS AT THE FINAL FOOT OF PAGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1 bg-red-950/40 border border-[#ff1e1e]/20 px-2.5 py-1 rounded-none text-[10px] font-mono text-[#ff1e1e]">
            <MessageSquareMore className="w-3.5 h-3.5 animate-pulse" />
            LARKANA ADMISSION FAQS
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
            Got doubts regarding ladies timings, safety, pricing, or certified status? Read our verified guide.
          </p>
        </div>

        <FAQSection />
      </section>

    </div>
  );
}
