import { useRef, useMemo } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";

export default function ScrollShoeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameIndex = useScrollFrame(sectionRef, 61);
  const paddedFrame = (frameIndex + 1).toString().padStart(3, "0");

  const angle = ((frameIndex / 60) * 360).toFixed(0);
  
  const zones = useMemo(() => [
    { start: 0, end: 14, title: "FRONT VIEW", desc: "Streamlined aerodynamic toe cap engineered for maximum forward propulsion.", badge: "AERO DESIGN" },
    { start: 15, end: 29, title: "LATERAL PROFILE", desc: "Reinforced side paneling provides ankle support without sacrificing style or flexibility.", badge: "FLEX PANEL" },
    { start: 30, end: 44, title: "HEEL DETAIL", desc: "Carbon-fiber heel counter for energy return and unmatched stability on every surface.", badge: "CARBON TECH" },
    { start: 45, end: 60, title: "SOLE REVEAL", desc: "Triple-density outsole with adaptive grip zones — designed to grip any terrain, in any weather.", badge: "GRIP TECH" }
  ], []);

  const currentZone = zones.find(z => frameIndex >= z.start && frameIndex <= z.end) || zones[0];

  return (
    <section 
      id="design" 
      ref={sectionRef} 
      className="relative w-full h-[3600px] sm:h-[6100px]"
    >
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#050505] flex items-center justify-center">
        
        {/* Background Mesh (subtle) */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_rgba(232,0,13,0.05)_0%,_transparent_70%)]" />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col sm:flex-row items-center justify-between">
          
          {/* Left Text Panel */}
          <div className="w-full sm:w-[30%] order-2 sm:order-1 mt-8 sm:mt-0 relative h-32 sm:h-48 flex items-center">
            {zones.map((zone, i) => (
              <div 
                key={i}
                className={`absolute left-0 transition-all duration-400 ease-out ${
                  currentZone.title === zone.title 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-5 pointer-events-none'
                }`}
              >
                <h3 className="font-orbitron font-bold text-2xl sm:text-4xl text-white mb-3 tracking-wide drop-shadow-[0_0_10px_rgba(232,0,13,0.3)]">
                  {zone.title}
                </h3>
                <p className="font-inter text-[#A0A0A0] text-sm sm:text-base leading-relaxed max-w-sm">
                  {zone.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Center Canvas */}
          <div className="w-full sm:w-[40%] order-1 sm:order-2 flex justify-center relative">
            {/* Angle Indicator */}
            <div className="absolute -top-10 sm:-top-20 right-0 sm:-right-10 font-orbitron text-lg sm:text-2xl text-[#E8000D] tracking-widest drop-shadow-[0_0_15px_rgba(232,0,13,0.8)]">
              {angle}°
            </div>
            
            <img 
              src={`/frames/ezgif-frame-${paddedFrame}.jpg`}
              alt="Shoe Rotation"
              className="w-full max-w-[500px] h-auto mix-blend-lighten drop-shadow-[0_0_20px_rgba(232,0,13,0.2)] will-change-transform"
            />
          </div>

          {/* Right Badge Panel */}
          <div className="hidden sm:flex w-[30%] order-3 relative h-48 items-center justify-end">
            {zones.map((zone, i) => (
              <div 
                key={i}
                className={`absolute right-0 transition-all duration-400 ease-out ${
                  currentZone.title === zone.title 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-5 pointer-events-none'
                }`}
              >
                <div className="border border-[#E8000D]/50 bg-[#E8000D]/10 px-4 py-2 flex items-center gap-3 backdrop-blur-sm">
                  <div className="w-2 h-2 rounded-full bg-[#E8000D] animate-pulse" />
                  <span className="font-rajdhani font-bold text-[#E8000D] tracking-[4px] uppercase text-sm">
                    {zone.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Progress Indicator */}
        <div className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 h-[150px] sm:h-[200px] w-8 sm:w-12 z-50 flex justify-center">
          <div className="h-full w-[1px] bg-white/10 relative">
            <div 
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 sm:w-2 sm:h-2 rounded-full bg-[#E8000D] shadow-[0_0_10px_#E8000D] transition-all duration-100 ease-linear"
              style={{ top: `${(frameIndex / 60) * 100}%` }}
            />
          </div>
          <div className="absolute bottom-[-30px] right-0 font-orbitron text-[10px] sm:text-[11px] text-[#E8000D] whitespace-nowrap">
            {paddedFrame}/061
          </div>
        </div>

      </div>
    </section>
  );
}
