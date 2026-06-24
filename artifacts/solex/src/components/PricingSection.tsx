import { useRef } from "react";
import { useIntersection } from "@/hooks/useIntersection";

export default function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersection(ref, { threshold: 0.1 });

  return (
    <section id="pricing" className="py-24 bg-[#070707] relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <h2 className="font-orbitron font-black text-4xl sm:text-[48px] text-white text-center mb-16 tracking-widest uppercase">
          OWN THE FUTURE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          
          {/* CLASSIC CARD */}
          <div 
            className={`order-2 md:order-1 bg-[#0F0F0F] border border-white/5 rounded-2xl p-8 flex flex-col transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-2 hover:border-[#E8000D]/30 ${hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <h3 className="font-rajdhani font-bold text-xl text-white tracking-widest uppercase mb-2">CLASSIC</h3>
            <div className="font-orbitron font-bold text-4xl text-white mb-6">$149</div>
            
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              {[
                "Standard Colorways (6)", 
                "Basic Cushioning", 
                "1-Year Warranty", 
                "Free Shipping"
              ].map((feat, i) => (
                <li key={i} className="flex items-center gap-3 font-inter text-sm text-[#A0A0A0]">
                  <span className="text-[#E8000D] text-lg font-bold">✓</span> {feat}
                </li>
              ))}
            </ul>

            <button className="w-full py-3 border border-white/20 text-white font-rajdhani font-bold text-sm tracking-[2px] uppercase transition-all duration-300 hover:border-white hover:bg-white/5">
              SELECT
            </button>
          </div>

          {/* PRO CARD (Center) */}
          <div 
            className={`order-1 md:order-2 relative z-10 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${hasIntersected ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
          >
            {/* Animated Ring */}
            <div className="absolute inset-[-4px] rounded-2xl bg-[conic-gradient(from_0deg,transparent_0deg,#E8000D_180deg,transparent_360deg)] animate-[spin_4s_linear_infinite] opacity-30 z-[-1]" />
            <div className="absolute inset-[-4px] rounded-2xl bg-[conic-gradient(from_180deg,transparent_0deg,#E8000D_180deg,transparent_360deg)] animate-[spin_4s_linear_infinite] opacity-30 z-[-1]" />
            
            <div className="bg-gradient-to-br from-[#1A0000] to-[#0F0F0F] border border-[#E8000D]/40 shadow-[0_0_40px_rgba(232,0,13,0.15),0_0_80px_rgba(232,0,13,0.05)] rounded-2xl p-8 relative overflow-hidden flex flex-col md:scale-105">
              
              <div className="absolute top-0 right-0 bg-[#E8000D] px-4 py-1 rounded-bl-lg font-rajdhani font-bold text-[11px] text-white tracking-widest uppercase">
                MOST POPULAR
              </div>

              <h3 className="font-rajdhani font-bold text-xl text-white tracking-widest uppercase mb-2 mt-2">PRO</h3>
              <div className="font-orbitron font-bold text-[56px] text-[#E8000D] mb-6 drop-shadow-[0_0_15px_rgba(232,0,13,0.5)]">
                $249
              </div>
              
              <ul className="flex flex-col gap-4 mb-8 flex-1">
                {[
                  "All 8 Colorways", 
                  "Reactive Cushioning Pro", 
                  "360° Animation Display", 
                  "3-Year Warranty",
                  "Priority Shipping",
                  "Custom Lace Set"
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 font-inter text-sm text-[#A0A0A0]">
                    <span className="text-[#E8000D] text-lg font-bold drop-shadow-[0_0_5px_#E8000D]">✓</span> 
                    <span className={i < 2 ? "text-white" : ""}>{feat}</span>
                  </li>
                ))}
              </ul>

              <button 
                className="w-full bg-[#E8000D] text-white font-rajdhani font-bold text-sm tracking-[3px] uppercase py-4 transition-all duration-300 hover:bg-[#FF1A24] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(232,0,13,0.5)]"
                style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
              >
                GET YOURS NOW
              </button>
            </div>
          </div>

          {/* ELITE CARD */}
          <div 
            className={`order-3 md:order-3 bg-[#0F0F0F] border border-white/5 rounded-2xl p-8 flex flex-col transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-2 hover:border-[#E8000D]/30 ${hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <h3 className="font-rajdhani font-bold text-xl text-white tracking-widest uppercase mb-2">ELITE</h3>
            <div className="font-orbitron font-bold text-4xl text-white mb-6">$399</div>
            
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              {[
                "Custom Colorway Design", 
                "Carbon Pro Cushioning", 
                "Numbered Edition Cert", 
                "Lifetime Warranty",
                "White Glove Delivery",
                "Exclusive Community Access"
              ].map((feat, i) => (
                <li key={i} className="flex items-center gap-3 font-inter text-sm text-[#A0A0A0]">
                  <span className="text-[#E8000D] text-lg font-bold">✓</span> {feat}
                </li>
              ))}
            </ul>

            <button className="w-full py-3 border border-white/20 text-white font-rajdhani font-bold text-sm tracking-[2px] uppercase transition-all duration-300 hover:border-white hover:bg-white/5">
              SELECT
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
