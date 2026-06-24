import { useState } from "react";

export default function ColorVariants() {
  const [activeColor, setActiveColor] = useState(1); // Default to Crimson Fire
  const [isFleshing, setIsFleshing] = useState(false);

  const colors = [
    { name: "Midnight Black", hex: "#0A0A0A", filter: "none" },
    { name: "Crimson Fire", hex: "#E8000D", filter: "hue-rotate(0deg) saturate(1.2)" },
    { name: "Stealth Grey", hex: "#4A4A4A", filter: "grayscale(0.7)" },
    { name: "Electric Blue", hex: "#0066FF", filter: "hue-rotate(200deg) saturate(1.5)" },
    { name: "Forest Green", hex: "#1A4A1A", filter: "hue-rotate(100deg) saturate(0.8)" },
    { name: "Midnight Navy", hex: "#0A0A3A", filter: "hue-rotate(220deg) saturate(0.6)" },
    { name: "Burnt Orange", hex: "#CC4400", filter: "hue-rotate(20deg) saturate(1.3)" },
    { name: "Pure White", hex: "#F5F5F5", filter: "grayscale(1) brightness(2)" }
  ];

  const handleColorChange = (index: number) => {
    if (activeColor === index) return;
    setIsFleshing(true);
    setActiveColor(index);
    setTimeout(() => setIsFleshing(false), 150);
  };

  return (
    <section id="gallery" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-black text-4xl sm:text-[48px] text-white tracking-wider mb-4">
            COLOR YOUR WORLD
          </h2>
          <p className="font-inter text-[#A0A0A0] text-[16px] max-w-lg mx-auto">
            Available in 8 exclusive colorways, each precision-matched.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Shoe Display */}
          <div className="relative aspect-[4/3] flex items-center justify-center bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)] rounded-2xl border border-white/5 overflow-hidden">
            <img 
              src="/frames/ezgif-frame-001.jpg" 
              alt={colors[activeColor].name}
              className={`w-[85%] h-auto mix-blend-lighten transition-opacity duration-150 ${isFleshing ? 'opacity-30' : 'opacity-100'}`}
              style={{ filter: colors[activeColor].filter }}
            />
            
            <div className="absolute bottom-6 left-6 flex gap-3">
              <div className="bg-[#E8000D]/10 border border-[#E8000D]/40 rounded px-3 py-1">
                <span className="font-rajdhani font-semibold text-[10px] sm:text-xs text-[#E8000D] uppercase tracking-[2px]">LIMITED EDITION</span>
              </div>
              <div className="bg-white/5 border border-white/20 rounded px-3 py-1">
                <span className="font-rajdhani font-semibold text-[10px] sm:text-xs text-white uppercase tracking-[2px]">HANDCRAFTED</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-4">
            {colors.map((color, index) => (
              <button
                key={color.name}
                onClick={() => handleColorChange(index)}
                className={`group flex items-center gap-6 p-4 rounded-xl border transition-all duration-300 hover:bg-white/5 ${
                  activeColor === index 
                    ? 'border-[#E8000D] bg-[#E8000D]/5 shadow-[0_0_20px_rgba(232,0,13,0.15)]' 
                    : 'border-transparent'
                }`}
                aria-pressed={activeColor === index}
              >
                <div 
                  className={`w-8 h-8 rounded-full transition-transform duration-300 group-hover:scale-110 ${
                    activeColor === index ? 'shadow-[0_0_15px_currentColor]' : ''
                  }`}
                  style={{ backgroundColor: color.hex, color: color.hex, border: color.hex === "#0A0A0A" ? '1px solid rgba(255,255,255,0.2)' : 'none' }}
                />
                <span className={`font-rajdhani font-bold text-[16px] tracking-wide transition-colors ${
                  activeColor === index ? 'text-white' : 'text-[#A0A0A0] group-hover:text-white/80'
                }`}>
                  {color.name}
                </span>
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
