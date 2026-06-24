import { useRef, useEffect, useState } from "react";
import { useIntersection } from "@/hooks/useIntersection";

export default function FeaturesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersection(ref, { threshold: 0.1, rootMargin: '0px' });
  const [activeColor, setActiveColor] = useState(0);

  const colors = [
    "#0A0A0A", "#E8000D", "#4A4A4A", "#0066FF", 
    "#1A4A1A", "#0A0A3A", "#CC4400", "#F5F5F5"
  ];

  return (
    <section id="features" className="py-24 sm:py-32 bg-[#050505] relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="font-rajdhani font-semibold text-[12px] text-[#E8000D] uppercase tracking-[5px] mb-4 block">
            ENGINEERED EXCELLENCE
          </span>
          <h2 className="font-orbitron font-black text-4xl sm:text-[52px] text-white leading-none mb-6">
            BUILT <span 
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: 'linear-gradient(135deg, #E8000D 0%, #FF6B6B 50%, #E8000D 100%)',
                backgroundSize: '200% 200%',
                animation: 'gradientShift 3s linear infinite'
              }}
            >DIFFERENT</span>
          </h2>
          <div className="w-[80px] h-[2px] bg-gradient-to-r from-transparent via-[#E8000D] to-transparent relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full bg-white/50 animate-[slideRight_2s_infinite]" />
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[220px]">
          
          {/* Card 1 (Large) */}
          <div 
            className={`group relative rounded-xl border border-white/5 bg-[#0F0F0F] overflow-hidden md:col-span-2 md:row-span-2 flex flex-col justify-end p-8 transition-all duration-700 ease-out hover:scale-[1.02] hover:border-[#E8000D]/40 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '0ms' }}
          >
            <div className="absolute inset-0 bg-[url('/frames/ezgif-frame-031.jpg')] bg-cover bg-center opacity-[0.85] mix-blend-lighten transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
            
            <div className="relative z-10">
              <h3 className="font-rajdhani font-bold text-[22px] text-white tracking-wide mb-2">360° ROTATION VIEW</h3>
              <p className="font-inter text-[#A0A0A0] text-[13px] leading-relaxed max-w-sm">
                Every angle perfected. The aerodynamic silhouette ensures zero drag, maximum stability, and an unmistakable profile.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div 
            className={`group relative rounded-xl border border-white/5 bg-[#0F0F0F] p-6 flex flex-col transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#E8000D]/30 md:col-span-1 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="w-10 h-10 rounded-full bg-[#E8000D]/10 flex items-center justify-center mb-auto">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8000D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </div>
            <h3 className="font-rajdhani font-bold text-[18px] text-white tracking-wide mt-4">INSTANT RESPONSE</h3>
            <p className="font-inter text-[#A0A0A0] text-[12px] mt-1">0ms reaction cushioning system</p>
          </div>

          {/* Card 3 */}
          <div 
            className={`group relative rounded-xl border border-white/5 bg-[#0F0F0F] p-6 flex flex-col transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#E8000D]/30 md:col-span-1 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="w-10 h-10 rounded-full bg-[#E8000D]/10 flex items-center justify-center mb-auto">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8000D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path>
                <line x1="16" y1="8" x2="2" y2="22"></line>
                <line x1="17.5" y1="15" x2="9" y2="15"></line>
              </svg>
            </div>
            <h3 className="font-rajdhani font-bold text-[18px] text-white tracking-wide mt-4">ULTRA LIGHTWEIGHT</h3>
            <p className="font-inter text-[#A0A0A0] text-[12px] mt-1">195g total shoe weight</p>
          </div>

          {/* Card 4 */}
          <div 
            className={`group relative rounded-xl border border-white/5 bg-[#0F0F0F] p-6 flex flex-col justify-center gap-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#E8000D]/30 md:col-span-1 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '300ms' }}
          >
            {[
              { label: "Comfort", value: 97 },
              { label: "Performance", value: 94 },
              { label: "Durability", value: 99 }
            ].map((stat, i) => (
              <div key={i} className="w-full">
                <div className="flex justify-between items-end mb-1.5">
                  <span className="font-rajdhani font-medium text-[13px] text-[#A0A0A0]">{stat.label}</span>
                  <span className="font-orbitron font-semibold text-[14px] text-[#E8000D]">{hasIntersected ? stat.value : 0}%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#8B0000] via-[#E8000D] to-[#FF6B6B] shadow-[0_0_10px_rgba(232,0,13,0.5)] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: hasIntersected ? `${stat.value}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Card 5 */}
          <div 
            className={`group relative rounded-xl border border-white/5 bg-[#0F0F0F] p-6 flex flex-col justify-between transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#E8000D]/30 md:col-span-1 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '400ms' }}
          >
            <div>
              <h3 className="font-rajdhani font-bold text-[16px] text-white tracking-wide uppercase mb-1">AVAILABLE IN 8 COLORWAYS</h3>
              <p className="font-inter text-[#A0A0A0] text-[12px]">Unmatched personalization.</p>
            </div>
            
            <div className="grid grid-cols-4 gap-3 mt-4">
              {colors.map((color, i) => (
                <button
                  key={i}
                  className={`w-6 h-6 rounded-full transition-transform hover:scale-125 ${activeColor === i ? 'ring-2 ring-offset-2 ring-offset-[#0F0F0F] ring-[#E8000D]' : ''}`}
                  style={{ backgroundColor: color, border: color === "#0A0A0A" ? "1px solid rgba(255,255,255,0.2)" : "none" }}
                  onClick={() => setActiveColor(i)}
                  aria-label={`Select color ${i}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
