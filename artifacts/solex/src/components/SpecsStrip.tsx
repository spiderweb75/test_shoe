import { useRef } from "react";
import { useIntersection } from "@/hooks/useIntersection";

export default function SpecsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersection(ref, { threshold: 0.2 });

  const specs = [
    { value: "195", unit: "g", label: "SHOE WEIGHT" },
    { value: "61", unit: "frames", label: "ANIMATION FRAMES" },
    { value: "360", unit: "°", label: "VIEW ROTATION" },
    { value: "3", unit: "layers", label: "SOLE DENSITY" },
    { value: "99", unit: "%", label: "COMFORT RATING" },
    { value: "8", unit: "colors", label: "COLORWAYS" },
    { value: "12", unit: "mm", label: "HEEL DROP" },
    { value: "∞", unit: "", label: "DURABILITY" },
  ];

  return (
    <section id="specs" className="py-20 relative bg-[#080808]" ref={ref}>
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #E8000D 0, #E8000D 1px, transparent 1px, transparent 10px)' }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12 text-center">
          <span className="font-rajdhani font-semibold text-[12px] text-[#A0A0A0] uppercase tracking-[5px] block mb-2">
            TECHNICAL SPECIFICATIONS
          </span>
          <h2 className="font-orbitron font-black text-3xl text-white tracking-widest uppercase">
            THE NUMBERS
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {specs.map((spec, i) => (
            <div 
              key={i} 
              className={`border-t border-[#E8000D] pt-4 transition-all duration-700 ease-out ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="font-rajdhani font-medium text-[12px] text-[#A0A0A0] tracking-wider mb-1">
                {spec.label}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-orbitron font-bold text-3xl sm:text-[36px] text-white leading-none">
                  {spec.value}
                </span>
                <span className="font-rajdhani text-[14px] text-[#E8000D] font-bold">
                  {spec.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
