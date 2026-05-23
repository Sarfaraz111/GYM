import { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { Transformation } from '../types';

interface BeforeAfterSliderProps {
  transformation: Transformation;
}

export default function BeforeAfterSlider({ transformation }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const onPointerDown = () => {
    setIsDragging(true);
  };

  useEffect(() => {
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      handlePointerMove(e.clientX);
    };

    const handleGlobalPointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handleGlobalPointerMove);
      window.addEventListener('pointerup', handleGlobalPointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col space-y-4">
      <div 
        id={`before-after-slider-${transformation.id}`}
        ref={containerRef}
        className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] rounded-none overflow-hidden select-none border border-[#ff1e1e]/20 red-glowing-effect cursor-ew-resize"
        onPointerDown={onPointerDown}
      >
        {/* After Image (Right / Background) */}
        <img 
          src={transformation.afterImg} 
          alt={`${transformation.memberName} After`} 
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-4 top-4 bg-gradient-to-r from-red-600 to-red-700 px-3 py-1 rounded-none text-xs font-display font-black tracking-widest text-white shadow-lg z-10 transition-transform duration-300 pointer-events-none uppercase">
          After (Fit / Ripped)
        </div>

        {/* Before Image (Left / Foreground, clipped) */}
        <div 
          className="absolute top-0 left-0 h-full overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={transformation.beforeImg} 
            alt={`${transformation.memberName} Before`} 
            className="absolute top-0 left-0 w-full h-full object-cover max-w-none pointer-events-none"
            style={{ 
              width: containerRef.current ? containerRef.current.offsetWidth : '100%',
              height: containerRef.current ? containerRef.current.offsetHeight : '100%'
            }}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute left-4 top-4 bg-zinc-900/90 border border-zinc-700 px-3 py-1 rounded-none text-xs font-display font-black tracking-widest text-gray-300 shadow-md z-10 transition-transform duration-300 pointer-events-none uppercase">
          Before Joining
        </div>

        {/* Vertical Split Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-[#ff1e1e] cursor-ew-resize z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Central Handle Slider Button */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-none bg-[#ff1e1e] border-4 border-[#0a0a0a] flex items-center justify-center text-white cursor-ew-resize hover:scale-110 active:scale-95 transition-all duration-200 shadow-[0_0_15px_rgba(255,30,30,0.6)]">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Member Transformation Text Info */}
      <div className="p-5 bg-[#111] border border-white/5 rounded-none shadow-inner text-left">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <h4 className="font-display font-black text-xl text-white tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#ff1e1e] rounded-none" />
            {transformation.memberName}
          </h4>
          <span className="text-xs font-mono font-black px-2.5 py-1 rounded-none bg-zinc-800 text-[#ff1e1e] w-fit">
            Duration: {transformation.duration}
          </span>
        </div>
        <p className="text-sm text-gray-400 font-light italic leading-relaxed">
          &ldquo;{transformation.story}&rdquo;
        </p>
        <p className="mt-3 text-xs text-[#ff1e1e] font-display font-black tracking-widest flex items-center gap-1 uppercase">
          Result: {transformation.achievement}
        </p>
      </div>
    </div>
  );
}
