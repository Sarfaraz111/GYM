import { useEffect, useState, ReactNode } from 'react';
import { Users, ShieldAlert, Award, Dumbbell } from 'lucide-react';

interface StatItemProps {
  label: string;
  targetNumber: number;
  suffix: string;
  icon: ReactNode;
}

function Counter({ targetNumber, suffix }: { targetNumber: number; suffix: string }) {
  const [count, setCount] = useState(Math.max(0, targetNumber - 40));

  useEffect(() => {
    let start = Math.max(0, targetNumber - 60);
    const end = targetNumber;
    if (start === end) return;

    const totalDuration = 1800; // 1.8 seconds
    const incrementTime = Math.max(Math.floor(totalDuration / (end - start)), 16);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [targetNumber]);

  return (
    <span className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter uppercase italic">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const stats: StatItemProps[] = [
    {
      label: "Active Members Enrolled",
      targetNumber: 1200,
      suffix: "+",
      icon: <Users className="w-6 h-6 text-[#ff1e1e]" />
    },
    {
      label: "Certified Elite Trainers",
      targetNumber: 8,
      suffix: "+",
      icon: <Award className="w-6 h-6 text-[#ff1e1e]" />
    },
    {
      label: "Proven Transformations",
      targetNumber: 450,
      suffix: "+",
      icon: <ShieldAlert className="w-6 h-6 text-[#ff1e1e]" />
    },
    {
      label: "High-End Gym Equipment",
      targetNumber: 55,
      suffix: "+",
      icon: <Dumbbell className="w-6 h-6 text-[#ff1e1e]" />
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 select-none" id="stats-section">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="glass-panel p-6 rounded-none flex flex-col items-center text-center space-y-4 relative overflow-hidden group hover:border-[#ff1e1e]/40 transition-all duration-300 bg-[#0c0c0c] border border-white/5"
        >
          {/* Subtle ambient light behind icon */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#ff1e1e]/5 to-transparent pointer-events-none" />
          
          <div className="p-3 bg-red-950/40 rounded-none border border-[#ff1e1e]/20 group-hover:scale-110 transition-transform duration-300">
            {stat.icon}
          </div>
          
          <div className="flex flex-col space-y-2">
            <Counter targetNumber={stat.targetNumber} suffix={stat.suffix} />
            <span className="text-[11px] md:text-xs text-zinc-400 font-display font-black uppercase tracking-widest">
              {stat.label}
            </span>
          </div>

          {/* Underline aesthetic anchor */}
          <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ff1e1e] group-hover:w-full transition-all duration-300" />
        </div>
      ))}
    </div>
  );
}
