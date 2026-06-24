import { useEffect, useState } from "react";
import ParticleBackground from "./ParticleBackground";

interface HeroSectionProps {
  onWatchFilm: () => void;
}

export default function HeroSection({ onWatchFilm }: HeroSectionProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger animation sequence shortly after mount
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="hero" className="relative min-h-[100dvh] w-full flex items-center overflow-hidden pt-20">
      {/* Background Mesh */}
      <div 
        className="absolute inset-0 z-0 opacity-80 mix-blend-screen"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 50%, rgba(139,0,0,0.25) 0%, transparent 70%),
            radial-gradient(ellipse 60% 80% at 80% 30%, rgba(232,0,13,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 100% 100% at 50% 100%, rgba(100,0,0,0.18) 0%, transparent 60%),
            #050505
          `,
          animation: 'bgPulse 8s infinite alternate ease-in-out'
        }}
      />
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: `linear-gradient(rgba(232,0,13,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,0,13,0.03) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />
      
      <ParticleBackground />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 items-center">
        
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-start gap-4">
          <div 
            className={`transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
            style={{ transitionDelay: '0ms' }}
          >
            <div className="bg-[#E8000D]/10 border border-[#E8000D]/40 rounded px-3 py-1 animate-pulse" style={{ animationDuration: '2s' }}>
              <span className="font-rajdhani font-semibold text-xs text-[#E8000D] uppercase tracking-[3px]">◉ NEW ARRIVAL 2025</span>
            </div>
          </div>

          <h1 className="flex flex-col">
            <span 
              className={`font-orbitron font-black text-4xl md:text-[72px] text-white tracking-tight leading-none transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
              style={{ transitionDelay: '100ms' }}
            >
              REDEFINE
            </span>
            <span 
              className={`font-orbitron font-black text-4xl md:text-[72px] tracking-tight leading-none transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
              style={{ transitionDelay: '200ms' }}
            >
              YOUR <span 
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #E8000D 0%, #FF6B6B 50%, #E8000D 100%)',
                  backgroundSize: '200% 200%',
                  animation: 'gradientShift 3s linear infinite'
                }}
              >STRIDE</span>
            </span>
          </h1>

          <div 
            className={`w-[60px] h-[2px] bg-[#E8000D] my-2 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
            style={{ transitionDelay: '300ms' }}
          />

          <p 
            className={`font-inter text-[#A0A0A0] text-[17px] leading-[1.7] max-w-[420px] transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
            style={{ transitionDelay: '400ms' }}
          >
            Engineered for those who demand more. Every curve, every sole, every stitch — precision-crafted for the extraordinary.
          </p>

          <div 
            className={`flex gap-6 mt-4 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
            style={{ transitionDelay: '600ms' }}
          >
            <div className="border-l-2 border-[#E8000D] pl-4">
              <div className="font-orbitron font-bold text-[32px] text-[#E8000D] leading-none">61</div>
              <div className="font-rajdhani text-[12px] text-[#A0A0A0] mt-1 uppercase">Animation Frames</div>
            </div>
            <div className="border-l-2 border-[#E8000D] pl-4">
              <div className="font-orbitron font-bold text-[32px] text-[#E8000D] leading-none">360°</div>
              <div className="font-rajdhani text-[12px] text-[#A0A0A0] mt-1 uppercase">Full Rotation</div>
            </div>
            <div className="border-l-2 border-[#E8000D] pl-4">
              <div className="font-orbitron font-bold text-[32px] text-[#E8000D] leading-none">#1</div>
              <div className="font-rajdhani text-[12px] text-[#A0A0A0] mt-1 uppercase">Premium Design</div>
            </div>
          </div>

          <div 
            className={`flex flex-wrap gap-4 mt-8 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}
            style={{ transitionDelay: '800ms' }}
          >
            <a 
              href="#pricing"
              className="bg-[#E8000D] text-white font-rajdhani font-bold text-[14px] uppercase tracking-[3px] px-10 py-4 transition-all duration-300 hover:bg-[#FF1A24] hover:-translate-y-[2px] active:translate-y-0 hover:shadow-[0_0_30px_rgba(232,0,13,0.6),0_0_60px_rgba(232,0,13,0.3)] inline-block"
              style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
            >
              EXPLORE NOW
            </a>
            
            <button 
              onClick={onWatchFilm}
              className="bg-transparent border border-white/20 text-white font-rajdhani font-bold text-[14px] uppercase tracking-[3px] px-8 py-4 transition-all duration-300 hover:border-[#E8000D] hover:text-[#E8000D] hover:-translate-y-[2px] active:translate-y-0"
              data-testid="button-watch-film"
            >
              ▶ WATCH FILM
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN (Shoe) */}
        <div 
          className={`relative w-full aspect-[3/2] max-w-[560px] mx-auto flex items-center justify-center transition-all duration-1000 ease-out ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          style={{ transitionDelay: '600ms' }}
        >
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-[#E8000D]/15 blur-[40px] rounded-full scale-[0.8] z-0 pointer-events-none" />
          
          <img 
            id="hero-shoe"
            src="/frames/ezgif-frame-001.jpg" 
            alt="SOLE//X Shoe"
            className="w-[90%] h-auto relative z-10 mix-blend-lighten will-change-transform"
          />

          {/* HUD Annotations */}
          <div className="hidden md:block absolute top-[10%] left-0 z-20">
            <div className="font-rajdhani font-medium text-[11px] text-[#E8000D] tracking-[2px] uppercase animate-pulse">ULTRA-GRIP SOLE</div>
            <div className="w-16 h-[1px] bg-[#E8000D]/50 mt-1" />
          </div>
          <div className="hidden md:block absolute top-[40%] -right-[10%] z-20">
            <div className="font-rajdhani font-medium text-[11px] text-[#E8000D] tracking-[2px] uppercase animate-pulse" style={{ animationDelay: '1s' }}>REACTIVE CUSHION</div>
            <div className="w-16 h-[1px] bg-[#E8000D]/50 mt-1 ml-auto" />
          </div>
          <div className="hidden md:block absolute bottom-[20%] right-[10%] z-20">
            <div className="font-rajdhani font-medium text-[11px] text-[#E8000D] tracking-[2px] uppercase animate-pulse" style={{ animationDelay: '2s' }}>PRECISION FIT</div>
            <div className="w-16 h-[1px] bg-[#E8000D]/50 mt-1 ml-auto" />
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '1200ms' }}
      >
        <span className="font-rajdhani text-[10px] text-[#A0A0A0] uppercase tracking-widest">SCROLL TO ROTATE</span>
        <div className="w-4 h-4 border-l-2 border-b-2 border-[#E8000D] -rotate-45 animate-bounce" />
      </div>
    </section>
  );
}
