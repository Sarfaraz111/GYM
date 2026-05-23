import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto" id="gym-faqs">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;

        return (
          <div 
            key={faq.id} 
            className="rounded-none border transition-all duration-300 glass-panel overflow-hidden border-white/5"
            style={{ 
              borderColor: isOpen ? 'rgba(255, 30, 30, 0.3)' : 'rgba(255, 255, 255, 0.05)',
              boxShadow: isOpen ? '0 10px 30px -10px rgba(255, 30, 30, 0.1)' : 'none'
            }}
          >
            {/* Toggle Header Button */}
            <button
              onClick={() => toggleFaq(faq.id)}
              className="w-full p-5 flex items-center justify-between text-left gap-4 focus:outline-none focus:ring-1 focus:ring-[#ff1e1e]/20 transition-all cursor-pointer"
              aria-expanded={isOpen}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-none mt-0.5 border shrink-0 transition-colors duration-300 ${isOpen ? 'bg-[#ff1e1e]/13 border-[#ff1e1e]/30 text-[#ff1e1e]' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}>
                  <HelpCircle className="w-4 h-4" />
                </div>
                <h4 className="font-display font-black text-sm uppercase tracking-wider text-white leading-snug">
                  {faq.question}
                </h4>
              </div>
              
              <div className={`p-1.5 rounded-none bg-zinc-900 border border-zinc-800 text-gray-400 transition-all duration-300 shrink-0 ${isOpen ? 'rotate-180 border-[#ff1e1e]/30 text-[#ff1e1e]' : ''}`}>
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {/* Answer body with absolute height transitions */}
            <div 
              className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[300px] border-t border-zinc-900' : 'max-h-0'}`}
              style={{ overflow: 'hidden' }}
            >
              <div className="p-5 text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed bg-[#0a0a0a]/30">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
