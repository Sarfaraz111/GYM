import { useState, useMemo } from 'react';
import { Calculator, HelpCircle, Activity, ArrowRight } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState<number>(70); // in kg
  const [height, setHeight] = useState<number>(170); // in cm

  const bmiValue = useMemo(() => {
    if (height <= 0) return 0;
    const heightInMeters = height / 100;
    const computed = weight / (heightInMeters * heightInMeters);
    return parseFloat(computed.toFixed(1));
  }, [weight, height]);

  const bmiCategoryDetails = useMemo(() => {
    if (bmiValue < 18.5) {
      return {
        label: "Underweight / Lean",
        color: "text-amber-400 border-amber-500/30 bg-amber-950/20",
        shadow: "shadow-[0_0_20px_rgba(251,191,36,0.15)]",
        percentage: Math.min(100, (bmiValue / 40) * 100),
        tip: "Recommended: Focus on heavy hypertrophic strength training and premium calorie surplus diets. Consume wholesome Pakistani foods like Beef Roti, high-protein Daal, and Whole Eggs. Our Elite Muscle-Building package is designed specifically for you!",
        membershipSuggestion: "Royal Elite VIP Package (3 Months)"
      };
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      return {
        label: "Healthy / Optimal Physique",
        color: "text-emerald-400 border-emerald-500/30 bg-emerald-950/20",
        shadow: "shadow-[0_0_20px_rgba(52,211,153,0.15)]",
        percentage: Math.min(100, (bmiValue / 40) * 100),
        tip: "Recommended: Keep crushing it! Maintain your elite physical metabolism. Focus on clean carbohydrate loading and heavy compound lifting progressions (Squats and Pull-ups) to maintain athletic tone.",
        membershipSuggestion: "Royal Standard Monthly or Yearly Access Plan"
      };
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      return {
        label: "Overweight / Fat-Loss Candidate",
        color: "text-orange-400 border-orange-500/30 bg-orange-950/20",
        shadow: "shadow-[0_0_20px_rgba(251,146,60,0.15)]",
        percentage: Math.min(100, (bmiValue / 40) * 100),
        tip: "Recommended: Implement a deliberate calorie-deficit schedule (cutting out deep-fried items, refined sugars and parathas). Add 30 minutes of high-intensity cardio intervals on our stepmills. Our Vanguard Fat Loss course will work wonders!",
        membershipSuggestion: "Royal Elite VIP 3-Month Plan"
      };
    } else {
      return {
        label: "Obese / Complete Transformation Target",
        color: "text-red-500 border-red-500/30 bg-red-950/20",
        shadow: "shadow-[0_0_25px_rgba(239,68,68,0.2)]",
        percentage: Math.min(100, (bmiValue / 40) * 100),
        tip: "Recommended: Priority action required. Our elite coaches suggest beginning with low-impact joint-safe elliptical cardio, steady state incline treadmill walking, and a zero-sugar local food regime. We will guide you step-by-step.",
        membershipSuggestion: "1-on-1 Personal Training Plan"
      };
    }
  }, [bmiValue]);

  return (
    <div id="interactive-bmi-calculator" className="glass-panel p-6 md:p-8 rounded-none border border-white/5 relative overflow-hidden flex flex-col space-y-6 bg-[#0c0c0c]">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-[#ff1e1e]/10 border border-[#ff1e1e]/20 rounded-none text-[#ff1e1e]">
          <Calculator className="w-6 h-6" />
        </div>
        <div className="text-left">
          <h3 className="font-display font-black text-2xl tracking-tight text-white uppercase">
            Interactive BMI Calculator
          </h3>
          <p className="text-xs text-gray-400 font-sans font-light">
            Instantly measure your fitness index and receive a localized metabolic routine.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Sliders Input */}
        <div className="space-y-6">
          {/* Weight Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-300">Body Weight (kg)</span>
              <span className="text-xl font-display font-bold text-[#ff1e1e]">
                {weight} <span className="text-xs text-gray-500 font-sans">kg</span>
              </span>
            </div>
            <input 
              type="range" 
              min="35" 
              max="160" 
              value={weight} 
              onChange={(e) => setWeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ff1e1e]"
            />
            <div className="flex justify-between text-[10px] text-gray-600 font-mono">
              <span>35 kg</span>
              <span>100 kg</span>
              <span>160 kg</span>
            </div>
          </div>

          {/* Height Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-300">Height (cm)</span>
              <span className="text-xl font-display font-bold text-[#ff1e1e]">
                {height} <span className="text-xs text-gray-500 font-sans">cm</span>
              </span>
            </div>
            <input 
              type="range" 
              min="120" 
              max="220" 
              value={height} 
              onChange={(e) => setHeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ff1e1e]"
            />
            <div className="flex justify-between text-[10px] text-gray-600 font-mono">
              <span>120 cm (3'11&quot;)</span>
              <span>170 cm (5'7&quot;)</span>
              <span>220 cm (7'2&quot;)</span>
            </div>
          </div>

          {/* Helpful context gauge */}
          <div className="pt-2 text-left">
            <div className="text-xs text-gray-500 flex items-center gap-1.5 bg-zinc-900/40 p-3 rounded-none border border-zinc-805">
              <HelpCircle className="w-4 h-4 text-zinc-500 shrink-0" />
              <span>BMI values relate body mass ratio to height parameters. Always couple with body fat ratio tests.</span>
            </div>
          </div>
        </div>

        {/* Dynamic Result Panel */}
        <div className={`p-6 rounded-none border transition-all duration-300 flex flex-col justify-between h-full space-y-4 ${bmiCategoryDetails.color} ${bmiCategoryDetails.shadow}`}>
          <div className="flex items-start justify-between">
            <div className="space-y-1 text-left">
              <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono font-black">Your Index</span>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-display font-black text-white tracking-tight">{bmiValue}</span>
                <span className="text-sm text-gray-300 font-medium font-sans">BMI Units</span>
              </div>
            </div>
            <div className="px-3 py-1.5 bg-[#0a0a0a]/60 rounded-none border border-[#ff1e1e]/10 text-xs font-mono font-medium tracking-tight text-white flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-[#ff1e1e] animate-pulse" />
              Active Assessment
            </div>
          </div>

          {/* Status Badge */}
          <div className="space-y-1.5 text-left">
            <span className="text-xs text-gray-400">Classified Status:</span>
            <div className="font-display font-black text-lg uppercase tracking-wide">
              {bmiCategoryDetails.label}
            </div>
          </div>

          {/* Graphical slider range visualization */}
          <div className="space-y-1">
            <div className="h-2 w-full bg-[#0a0a0a]/60 rounded-none overflow-hidden relative border border-white/5">
              <div 
                className="absolute top-0 bottom-0 bg-gradient-to-r from-yellow-400 via-emerald-400 to-red-600 transition-all duration-300 rounded-none"
                style={{ width: `${bmiCategoryDetails.percentage}%` }}
              />
              {/* Pointer indicator pin */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white transition-all duration-300"
                style={{ left: `${bmiCategoryDetails.percentage}%`, transform: 'translateX(-50%)' }}
              />
            </div>
            <div className="flex justify-between text-[8px] text-gray-400 font-mono px-0.5">
              <span>Below 18.5 (Underweight)</span>
              <span>18.5-24.9 (Safe)</span>
              <span>25+ (Target Range)</span>
            </div>
          </div>

          {/* Recommendation quote */}
          <p className="text-xs leading-relaxed text-gray-300 border-t border-white/5 pt-3">
            {bmiCategoryDetails.tip}
          </p>

          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
            <span className="text-gray-400">Suggested program:</span>
            <span className="font-display font-bold text-white uppercase tracking-wider flex items-center gap-1">
              {bmiCategoryDetails.membershipSuggestion}
              <ArrowRight className="w-3 h-3 text-[#ff1e1e]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
