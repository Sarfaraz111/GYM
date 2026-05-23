import { useState, useMemo } from 'react';
import { Camera, Eye, Play, Sparkles, X, Heart, Shield } from 'lucide-react';
import { GALLERY_ITEMS, TRANSFORMATIONS } from '../../data';
import BeforeAfterSlider from '../BeforeAfterSlider';

export default function GalleryView() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'equipment' | 'workout' | 'transform' | 'trainer'>('all');
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  // Filter items
  const filteredGallery = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(item => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-16 md:space-y-24 py-12">
      
      {/* Gallery Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto pt-12">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
          Visual Tour & Evidence
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          The Royal <span className="text-gradient">Showcase</span>
        </h1>
        <p className="text-xs sm:text-base text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
          Take a premium digital tour of our heavy plate racks, pristine locker rooms, separate cardio sections, and real transformation stories.
        </p>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-2 mb-10 select-none">
          {([
            { id: 'all', label: 'All Photos' },
            { id: 'equipment', label: 'Elite Machines' },
            { id: 'workout', label: 'Workout Arenas' },
            { id: 'transform', label: 'Transformations' }
          ] as const).map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2.5 rounded-none font-display text-xs font-black uppercase tracking-widest border transition-all duration-200 cursor-pointer ${isSelected ? 'bg-[#ff1e1e] border-[#ff1e1e] text-white shadow-md' : 'bg-zinc-950 border-zinc-900 text-gray-400 hover:text-white hover:border-zinc-800'}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div 
              key={item.id}
              onClick={() => setZoomImg(item.image)}
              className="glass-panel rounded-none overflow-hidden aspect-4/3 relative group cursor-pointer border border-[#ff1e1e]/15 hover:border-[#ff1e1e]/50 transition-all duration-300"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.8]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              
              {/* Cover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />
              
              {/* Zoom overlay indicator */}
              <div className="absolute inset-0 flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className="p-3 bg-[#ff1e1e] text-white shadow-lg pointer-events-none rounded-none">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              {/* Title label at the bottom */}
              <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#ff1e1e] font-black block mb-1">
                  {item.category}
                </span>
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider truncate">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BEFORE-AFTER TRANSFORMATIONS DOUBLE DISPLAY SLIDER */}
      <section className="bg-[#080808] border-y border-zinc-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff1e1e] font-bold block">
              Proven physical evidence
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
              Real Transformation Sliders
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto leading-relaxed font-light">
              Experience the visual proof of our results-guided training. Interact with the slider handles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {TRANSFORMATIONS.map((trans) => (
              <div key={trans.id} className="bg-[#0c0c0c] border border-zinc-900/60 p-4 rounded-none">
                <BeforeAfterSlider transformation={trans} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO REPRESENTATION SUITE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="glass-panel p-6 sm:p-10 rounded-none grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#111] border border-white/5 relative overflow-hidden">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-950/40 border border-[#ff1e1e]/20 rounded-none text-xs font-mono text-[#ff1e1e]">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Cinematic Virtual Experience
            </div>
            <h3 className="font-display font-black text-2xl md:text-3xl text-gradient uppercase tracking-tight leading-none">
              The Royal Atmosphere Motivation Reel
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed font-light">
              Watch a quick compilation of our Gents heavy weight sessions, high-energy cardio flows, and 1-on-1 private ladies postural guidance. Feel the heavy iron energy.
            </p>

            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-none space-y-2 text-xs">
              <div className="flex items-center gap-2 text-white font-black uppercase tracking-wider">
                <Shield className="w-4 h-4 text-[#ff1e1e]" />
                <span>Authorized Media Release</span>
              </div>
              <p className="text-gray-500 font-light font-sans">
                Filmed directly inside our shopping center floor by certified multimedia producers based in Sindh.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-video rounded-none overflow-hidden border border-zinc-900 relative group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000" 
              alt="Gym Tutorial Video Cover" 
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 filter brightness-[0.4]"
              referrerPolicy="no-referrer"
            />
            {/* Absolute Glowing play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-none bg-[#ff1e1e] border-4 border-black/50 flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-all duration-300 shadow-[0_0_30px_rgba(255,30,30,0.6)]">
                <Play className="w-5 h-5 fill-white ml-1" />
              </div>
            </div>

            {/* Video overlay subtitle tag */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-gray-400 bg-black/95 p-3 rounded-none border border-zinc-800">
              <span className="font-black text-white uppercase tracking-wider text-[10px]">The Royal Fitness Gym Larkana 2026 Promo</span>
              <span className="font-mono text-[9px] text-[#ff1e1e]">1m 45s</span>
            </div>
          </div>

        </div>
      </section>

      {/* Lighbox image zoom panel popup */}
      {zoomImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-zoom-out pointer-events-auto"
            onClick={() => setZoomImg(null)}
          />
          <div className="relative max-w-4xl max-h-[85vh] rounded-none overflow-hidden border border-[#ff1e1e]/20 z-10">
            <button 
              onClick={() => setZoomImg(null)}
              className="absolute top-4 right-4 p-2.5 rounded-none bg-black/90 text-white border border-zinc-800 hover:text-[#ff1e1e] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img 
              src={zoomImg} 
              alt="Zoomed Gym Asset" 
              className="w-full h-auto max-h-[80vh] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

    </div>
  );
}
