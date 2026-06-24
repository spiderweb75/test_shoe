export default function ParallaxBanner() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-[url('/frames/ezgif-frame-031.jpg')] bg-cover bg-center bg-fixed mix-blend-lighten"
      />
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(139,0,0,0.7) 0%, rgba(5,5,5,0.8) 60%, rgba(232,0,13,0.4) 100%)'
        }}
      />

      {/* Decorative Lines */}
      <div className="absolute top-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8000D] to-transparent opacity-40" />
      <div className="absolute bottom-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8000D] to-transparent opacity-40" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 border border-white/5 bg-[#050505]/40 backdrop-blur-sm p-12 lg:p-20">
        
        {/* L-Brackets */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#E8000D]" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#E8000D]" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#E8000D]" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#E8000D]" />

        <h2 className="flex flex-col mb-6">
          <span className="font-orbitron font-black text-5xl md:text-[80px] text-white tracking-tight leading-none drop-shadow-xl">
            WHERE EVERY
          </span>
          <span 
            className="font-orbitron font-black text-5xl md:text-[80px] tracking-tight leading-none text-transparent bg-clip-text mt-2"
            style={{
              backgroundImage: 'linear-gradient(135deg, #E8000D 0%, #FF6B6B 50%, #E8000D 100%)',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 3s linear infinite'
            }}
          >
            STEP COUNTS
          </span>
        </h2>
        
        <p className="font-inter font-light italic text-xl md:text-[24px] text-white/70 mb-10">
          Not just a shoe. A statement.
        </p>

        <a 
          href="#pricing"
          className="bg-[#E8000D] text-white font-rajdhani font-bold text-[14px] uppercase tracking-[3px] px-12 py-4 transition-all duration-300 hover:bg-[#FF1A24] hover:-translate-y-[2px] active:translate-y-0 hover:shadow-[0_0_30px_rgba(232,0,13,0.6)] inline-block"
          style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
        >
          EXPLORE NOW
        </a>
      </div>
    </section>
  );
}
