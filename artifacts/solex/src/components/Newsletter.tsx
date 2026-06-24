export default function Newsletter() {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden flex items-center justify-center">
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-orbitron font-black text-[120px] md:text-[200px] text-white/[0.02] tracking-tighter select-none pointer-events-none whitespace-nowrap">
        SOLX
      </div>

      <div className="max-w-xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        <svg 
          width="48" height="48" viewBox="0 0 24 24" fill="none" 
          stroke="#E8000D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          className="mb-6 drop-shadow-[0_0_10px_rgba(232,0,13,0.5)]"
        >
          <path d="M4 7.00005L10.2 11.65C11.2667 12.45 12.7333 12.45 13.8 11.65L20 7"></path>
          <rect x="3" y="5" width="18" height="14" rx="2"></rect>
        </svg>

        <h2 className="font-orbitron font-bold text-3xl sm:text-[36px] text-white mb-4 uppercase leading-tight">
          JOIN THE INNER CIRCLE
        </h2>
        
        <p className="font-inter text-[#A0A0A0] text-[16px] mb-8 max-w-[480px]">
          Be the first to access new drops, exclusive colorways, and members-only events.
        </p>

        <form className="w-full flex flex-col sm:flex-row gap-3 sm:gap-0" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            required
            className="flex-1 bg-white/5 border border-white/10 px-6 py-4 font-inter text-white text-sm placeholder:text-[#A0A0A0] focus:outline-none focus:border-[#E8000D] focus:shadow-[0_0_0_2px_rgba(232,0,13,0.2)] transition-all rounded-none"
          />
          <button 
            type="submit"
            className="bg-[#E8000D] text-white font-rajdhani font-bold text-[13px] uppercase tracking-[2px] px-8 py-4 transition-colors hover:bg-[#FF1A24]"
          >
            SUBSCRIBE
          </button>
        </form>

        <p className="font-inter text-[#A0A0A0] text-[12px] mt-6 flex items-center gap-2">
          <span className="text-white/50">🔒</span> No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
