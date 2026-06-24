import { useEffect, useState } from "react";

interface LoadingScreenProps {
  progress: number;
  loaded: boolean;
}

export default function LoadingScreen({ progress, loaded }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => setVisible(false), 800);
      return () => clearTimeout(t);
    }
  }, [loaded]);

  if (!visible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100000] bg-[#050505] flex flex-col items-center justify-center transition-opacity duration-800 ease-out ${loaded ? 'opacity-0' : 'opacity-100'}`}
      data-testid="loading-screen"
    >
      <h1 className="font-orbitron font-black text-4xl md:text-5xl text-white tracking-widest mb-8 animate-pulse shadow-glow" style={{ textShadow: '0 0 20px rgba(232,0,13,0.6), 0 0 40px rgba(232,0,13,0.3)' }}>
        SOLE<span className="text-[#E8000D]">//</span>X
      </h1>

      <div className="w-64 md:w-96 max-w-[80vw] flex flex-col items-center">
        <div className="w-full h-[2px] bg-white/10 relative overflow-hidden mb-4">
          <div 
            className="absolute top-0 left-0 h-full transition-all duration-300 ease-out shadow-[0_0_10px_rgba(232,0,13,0.8)]"
            style={{ 
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #8B0000, #E8000D, #FF6B6B)'
            }}
          />
        </div>
        
        <div className="font-orbitron font-bold text-[#E8000D] text-sm tracking-widest">
          LOADING... {progress}%
        </div>
      </div>
    </div>
  );
}
