import { useState } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { LOCAL_INFO, TRAINERS } from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Views
import HomeView from './components/pages/HomeView';
import AboutView from './components/pages/AboutView';
import ServicesView from './components/pages/ServicesView';
import MembershipView from './components/pages/MembershipView';
import GalleryView from './components/pages/GalleryView';
import ContactView from './components/pages/ContactView';

// Overlay Modals
import InquiryModal from './components/InquiryModal';
import TrainerModal from './components/TrainerModal';
import { Trainer } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<string>('home');
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryPlanPreset, setInquiryPlanPreset] = useState('');
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);

  // Trigger inquiry popup with option to preselect a specific package
  const handleOpenInquiry = (planName: string = '') => {
    setInquiryPlanPreset(planName);
    setIsInquiryOpen(true);
  };

  const handleOpenTrainerDetails = (trainerId: string) => {
    const trainerObj = TRAINERS.find(t => t.id === trainerId);
    if (trainerObj) {
      setSelectedTrainer(trainerObj);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render the selected structural view
  const renderActiveView = () => {
    switch (activeView) {
      case 'home':
        return (
          <HomeView 
            onOpenInquiry={handleOpenInquiry} 
            onNavigate={setActiveView} 
            onOpenTrainerDetails={handleOpenTrainerDetails}
          />
        );
      case 'about':
        return <AboutView onOpenInquiry={() => handleOpenInquiry()} />;
      case 'services':
        return <ServicesView onOpenInquiry={handleOpenInquiry} />;
      case 'membership':
        return <MembershipView onOpenInquiry={handleOpenInquiry} />;
      case 'gallery':
        return <GalleryView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            onOpenInquiry={handleOpenInquiry} 
            onNavigate={setActiveView} 
            onOpenTrainerDetails={handleOpenTrainerDetails}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white flex flex-col justify-between selection:bg-[#ff1e1e] selection:text-white antialiased font-sans relative overflow-hidden">
      
      {/* BACKGROUND DECORATIVE GLOWS */}
      <div className="absolute top-[-100px] right-[-100px] w-[650px] h-[650px] bg-[#ff1e1e] rounded-full blur-[180px] opacity-[0.14] pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[450px] h-[450px] bg-[#ff1e1e] rounded-full blur-[150px] opacity-[0.08] pointer-events-none z-0" />

      {/* 1. STICKY NAVBAR */}
      <Navbar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onOpenInquiry={() => handleOpenInquiry()} 
      />

      {/* 2. DYNAMIC VIEW CONTAINER */}
      <main className="flex-grow relative z-10">
        {renderActiveView()}
      </main>

      {/* 3. FOOTER */}
      <Footer 
        onNavigate={setActiveView} 
        onOpenInquiry={() => handleOpenInquiry()} 
      />

      {/* 4. GLOBAL INTERACTIVE UTILITIES */}
      
      {/* WhatsApp Floating Button */}
      <a 
        href={LOCAL_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-45 p-4 bg-emerald-550 hover:bg-emerald-600 text-white rounded-none border border-emerald-500/25 shadow-[0_4px_30px_rgba(16,185,129,0.3)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center group"
        aria-label="Contact Royal Fitness Gym on WhatsApp"
        id="global-whatsapp-floating-button"
      >
        <MessageCircle className="w-5 h-5 shrink-0 fill-white text-emerald-500 group-hover:rotate-12 transition-transform duration-300" />
        <span className="max-w-px overflow-hidden group-hover:max-w-xs group-hover:ml-3 text-[10px] font-display font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap">
          WhatsApp Desk
        </span>
      </a>

      {/* Direct Call / Scroll to Top combined stack */}
      <div className="fixed bottom-6 right-6 z-45 flex flex-col gap-3">
        {/* Call Now button */}
        <a
          href={LOCAL_INFO.callUrl}
          className="p-3.5 bg-zinc-900 hover:bg-[#ff1e1e] border border-zinc-800 text-white rounded-none shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center"
          title="Direct Dial Front Desk"
          aria-label="Direct Dial Front Desk"
          id="global-call-now-button"
        >
          <Phone className="w-5 h-5 text-[#ff1e1e] hover:text-white" />
        </a>

        {/* Back to top button */}
        <button
          onClick={handleScrollToTop}
          className="p-3.5 bg-zinc-900 hover:bg-[#ff1e1e] border border-zinc-800 text-white rounded-none shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
          title="Scroll Back To Top"
          aria-label="Scroll Back To Top"
          id="global-scroll-top-button"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      {/* 5. PORTAL SHADOW MODAL COMPONENT CORES */}
      <InquiryModal 
        isOpen={isInquiryOpen} 
        onClose={() => setIsInquiryOpen(false)} 
        preselectedPlan={inquiryPlanPreset} 
      />

      <TrainerModal 
        trainer={selectedTrainer} 
        onClose={() => setSelectedTrainer(null)} 
      />

    </div>
  );
}
