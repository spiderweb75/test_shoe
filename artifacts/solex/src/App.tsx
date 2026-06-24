import { useState } from "react";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ScrollShoeSection from "@/components/ScrollShoeSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import SpecsStrip from "@/components/SpecsStrip";
import ParallaxBanner from "@/components/ParallaxBanner";
import ColorVariants from "@/components/ColorVariants";
import PricingSection from "@/components/PricingSection";
import Testimonials from "@/components/Testimonials";
import FilmStrip from "@/components/FilmStrip";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { useFramePreloader } from "@/hooks/useFramePreloader";

export default function App() {
  const { loaded, progress } = useFramePreloader(61);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <CustomCursor />
      <LoadingScreen loaded={loaded} progress={progress} />

      {/* Main Content only visible when loaded to prevent jitter */}
      <div 
        className={`w-full min-h-screen bg-[#050505] text-white transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'}`}
      >
        <Navbar />
        
        <main>
          <HeroSection onWatchFilm={() => setIsVideoOpen(true)} />
          <ScrollShoeSection />
          <FeaturesGrid />
          <SpecsStrip />
          <ParallaxBanner />
          <ColorVariants />
          <PricingSection />
          <Testimonials />
          <FilmStrip />
          <Newsletter />
        </main>

        <Footer />
      </div>

      {/* Watch Film Modal */}
      {isVideoOpen && (
        <div 
          className="fixed inset-0 z-[100000] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setIsVideoOpen(false)}
        >
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-[0_0_50px_rgba(232,0,13,0.3)]">
            <button 
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-[#E8000D] font-bold text-xl flex items-center justify-center hover:bg-[#E8000D] hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setIsVideoOpen(false);
              }}
            >
              ✕
            </button>
            <video 
              src="/ad-video.mp4" 
              className="w-full h-full object-contain"
              controls
              autoPlay
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
