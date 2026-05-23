import { Check, X } from 'lucide-react';
import { PRICING_COMPARISON } from '../data';

export default function PricingComparison() {
  return (
    <div className="overflow-x-auto rounded-none border border-white/5 glass-panel">
      <table className="w-full text-left border-collapse min-w-[700px]">
        <thead>
          <tr className="border-b border-zinc-900 bg-black/40">
            <th className="p-5 font-display text-sm font-black uppercase tracking-wider text-gray-400">Gym Feature Privileges</th>
            <th className="p-5 text-center font-display text-sm font-black uppercase tracking-wider text-white">
              Royal Standard
              <span className="block text-[10px] text-[#ff1e1e] font-sans font-normal lowercase">Rs 2,500/mo</span>
            </th>
            <th className="p-5 text-center font-display text-sm font-black uppercase tracking-wider text-[#ff1e1e] bg-[#ff1e1e]/5">
              Royal Elite VIP
              <span className="block text-[10px] text-gray-400 font-sans font-normal lowercase">Rs 6,500/3-mo</span>
            </th>
            <th className="p-5 text-center font-display text-sm font-black uppercase tracking-wider text-white">
              Sovereign Year
              <span className="block text-[10px] text-gray-500 font-sans font-normal lowercase">Rs 22,000/yr</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-900 font-sans text-sm">
          {PRICING_COMPARISON.features.map((item, idx) => (
            <tr key={idx} className="hover:bg-zinc-900/40 transition-colors duration-150">
              <td className="p-5 text-gray-300 font-light tracking-wide">{item.name}</td>
              
              {/* Monthly Column */}
              <td className="p-5 text-center">
                <div className="flex justify-center">
                  {item.monthly ? (
                    <span className="p-1 rounded-none bg-red-950/20 border border-[#ff1e1e]/30 text-[#ff1e1e]">
                      <Check className="w-4 h-4" />
                    </span>
                  ) : (
                    <X className="w-4 h-4 text-zinc-700" />
                  )}
                </div>
              </td>

              {/* Quarterly Column */}
              <td className="p-5 text-center bg-[#ff1e1e]/5">
                <div className="flex justify-center">
                  {item.quarterly ? (
                    <span className="p-1 rounded-none bg-red-950/40 border border-[#ff1e1e] text-[#ff1e1e] shadow-[0_0_8px_rgba(255,30,30,0.3)]">
                      <Check className="w-4 h-4" />
                    </span>
                  ) : (
                    <X className="w-4 h-4 text-zinc-700" />
                  )}
                </div>
              </td>

              {/* Yearly Column */}
              <td className="p-5 text-center">
                <div className="flex justify-center">
                  {item.yearly ? (
                    <span className="p-1 rounded-none bg-red-950/20 border border-[#ff1e1e]/30 text-white">
                      <Check className="w-4 h-4" />
                    </span>
                  ) : (
                    <X className="w-4 h-4 text-zinc-700" />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
