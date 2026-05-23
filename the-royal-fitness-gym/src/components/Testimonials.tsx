import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000); // Shift every 6 seconds

    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeReview = TESTIMONIALS[currentIndex];

  if (!activeReview) return null;

  return (
    <div 
      className="relative max-w-4xl mx-auto w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id="member-testimonials-carousel"
    >
      {/* Decorative quotes background marks */}
      <div className="absolute -top-10 -left-6 md:-left-12 opacity-5 select-none text-white pointer-events-none">
        <Quote className="w-32 h-32" />
      </div>

      <div className="glass-panel p-6 sm:p-10 md:p-12 rounded-none relative overflow-hidden transition-all duration-300 border border-[#ff1e1e]/20 bg-[#0c0c0c]/80 text-left">
        
        {/* Shifting visual state indicator - horizontal active timeline bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-zinc-900 pointer-events-none">
          <div 
            className="h-full bg-gradient-to-r from-[#ff1e1e] to-red-800 transition-all duration-[6000ms] ease-linear"
            style={{ width: isHovered ? '0%' : '100%' }}
            key={currentIndex} // Reset animation transition upon every swap
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Avatar Profile frame */}
          <div className="md:col-span-4 flex flex-col items-center justify-center text-center space-y-4">
            <div className="relative group">
              {/* Spinning red ambient aura */}
              <div className="absolute inset-0 rounded-none border border-dashed border-[#ff1e1e]/40 group-hover:rotate-45 transition-transform duration-[4s] pointer-events-none" />
              <div className="p-1">
                <img 
                  src={activeReview.image} 
                  alt={activeReview.name} 
                  className="w-24 h-24 md:w-32 md:h-32 rounded-none object-cover border-2 border-[#ff1e1e] red-glowing-effect"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="space-y-0.5">
              <h4 className="font-display font-black text-lg text-white uppercase tracking-wider">
                {activeReview.name}
              </h4>
              <p className="text-xs text-zinc-500 font-sans uppercase tracking-widest font-black">
                {activeReview.role}
              </p>
              <p className="text-[10px] text-[#ff1e1e] font-mono tracking-widest uppercase font-black">
                {activeReview.location}
              </p>
            </div>
          </div>

          {/* Comment Bubble Content */}
          <div className="md:col-span-8 flex flex-col space-y-4 justify-between h-full text-left">
            {/* Super gold star rating stars */}
            <div className="flex items-center gap-1 justify-start">
              {[...Array(activeReview.rating)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>

            {/* Quote block */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-gray-250 font-light italic leading-relaxed relative">
              &ldquo;{activeReview.comment}&rdquo;
            </p>

            {/* Quick tag */}
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-black">
              ✦ Verified Larkana Elite Member
            </span>
          </div>
        </div>

        {/* Carousel manual navigation arrow buttons */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-none bg-zinc-950/80 border border-zinc-900 text-gray-400 hover:text-white hover:border-[#ff1e1e]/40 transition-all duration-200 cursor-pointer"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleNext}
            className="p-2.5 rounded-none bg-zinc-950/80 border border-zinc-900 text-gray-400 hover:text-white hover:border-[#ff1e1e]/40 transition-all duration-200 cursor-pointer"
            aria-label="Next Review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic visual slider Pagination index dots */}
        <div className="absolute bottom-10 left-6 sm:left-12 flex gap-1.5 items-center">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-300 rounded-none cursor-pointer ${currentIndex === idx ? 'w-6 bg-[#ff1e1e]' : 'w-1.5 bg-zinc-800 hover:bg-zinc-700'}`}
              aria-label={`Go to testimonial slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
