import { useRef } from "react";
import { useIntersection } from "@/hooks/useIntersection";

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersection(ref, { threshold: 0.1 });

  const reviews = [
    {
      quote: "I've run marathons in 12 different shoe brands. Nothing comes close to this. The sole response is unlike anything I've felt before.",
      name: "MARCUS K.",
      title: "Elite Marathon Runner"
    },
    {
      quote: "The design is art. I get stopped on the street every single time I wear these. The colorway options are insane.",
      name: "ZARA M.",
      title: "Fashion Influencer"
    },
    {
      quote: "For casual to performance, these do it all. The comfort rating of 99% isn't a lie — my feet have never been happier.",
      name: "JAMES T.",
      title: "Lifestyle Athlete"
    }
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden" ref={ref}>
      {/* Background Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(232,0,13,1) 1px, transparent 1px), linear-gradient(90deg, rgba(232,0,13,1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="font-orbitron font-bold text-3xl sm:text-[40px] text-white text-center mb-16 uppercase">
          WORN BY CHAMPIONS
        </h2>

        <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar">
          {reviews.map((rev, i) => (
            <div 
              key={i}
              className={`min-w-[300px] md:min-w-0 bg-[#0F0F0F] border border-white/5 rounded-xl p-8 relative flex flex-col justify-between transition-all duration-700 snap-center hover:-translate-y-2 hover:border-[#E8000D]/30 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="absolute top-4 left-6 font-orbitron font-black text-[64px] text-[#E8000D]/20 leading-none select-none pointer-events-none">
                ❝
              </div>
              
              <div className="relative z-10 mb-6">
                <div className="text-[#E8000D] text-[14px] tracking-widest mb-4">
                  ★★★★★
                </div>
                <p className="font-inter italic text-[15px] text-[#A0A0A0] leading-[1.8]">
                  "{rev.quote}"
                </p>
              </div>

              <div className="relative z-10 border-t border-white/5 pt-4">
                <div className="font-rajdhani font-bold text-[16px] text-white">
                  {rev.name}
                </div>
                <div className="font-rajdhani text-[12px] text-[#E8000D] uppercase tracking-[2px] mt-1">
                  {rev.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
