export default function FilmStrip() {
  const frames = ["001", "010", "020", "030", "040", "050", "061"];
  const displayFrames = [...frames, ...frames]; // Duplicate for seamless scroll

  return (
    <section className="py-12 bg-[#050505] overflow-hidden border-t border-b border-white/5">
      <div className="text-center mb-8">
        <span className="font-rajdhani font-semibold text-[12px] text-[#E8000D] uppercase tracking-[5px]">
          GALLERY
        </span>
      </div>

      <div className="relative flex w-[200vw] sm:w-[150vw] md:w-[100vw]">
        <div 
          className="flex w-[200%] md:w-[200%]"
          style={{ animation: 'filmScroll 20s linear infinite' }}
        >
          {displayFrames.map((frame, i) => (
            <div key={i} className="flex-1 px-1 sm:px-2 group">
              <img 
                src={`/frames/ezgif-frame-${frame}.jpg`} 
                alt={`Shoe Frame ${frame}`}
                className="h-[150px] sm:h-[240px] w-auto object-cover opacity-60 grayscale-[30%] transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 cursor-pointer mix-blend-lighten"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
