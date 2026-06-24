export default function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-[#E8000D]/15 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="flex flex-col">
            <a href="#" className="font-orbitron font-black text-[22px] text-white tracking-widest mb-4 inline-block">
              SOLE<span className="text-[#E8000D] drop-shadow-[0_0_10px_rgba(232,0,13,0.8)]">//</span>X
            </a>
            <p className="font-inter text-[#A0A0A0] text-sm mb-6">
              Beyond every step.
            </p>
            <div className="flex items-center gap-4">
              {['Twitter/X', 'Instagram', 'TikTok', 'YouTube'].map(social => (
                <a 
                  key={social} 
                  href="#" 
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#A0A0A0] transition-all hover:bg-[#E8000D]/20 hover:text-[#E8000D] hover:-translate-y-1"
                  aria-label={social}
                >
                  <div className="w-3 h-3 bg-current rounded-sm" /> {/* Placeholder for actual icons */}
                </a>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-rajdhani font-semibold text-[11px] text-[#A0A0A0] uppercase tracking-[3px] mb-6">
              PRODUCT
            </h4>
            <ul className="flex flex-col gap-4">
              {['Features', 'Specifications', 'Colorways', 'Gallery', 'Compare'].map(link => (
                <li key={link}>
                  <a href="#" className="font-inter text-[14px] text-[#A0A0A0] transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-rajdhani font-semibold text-[11px] text-[#A0A0A0] uppercase tracking-[3px] mb-6">
              SUPPORT
            </h4>
            <ul className="flex flex-col gap-4">
              {['FAQ', 'Shipping', 'Returns', 'Size Guide', 'Contact'].map(link => (
                <li key={link}>
                  <a href="#" className="font-inter text-[14px] text-[#A0A0A0] transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Col 3 */}
          <div>
            <h4 className="font-rajdhani font-semibold text-[11px] text-[#A0A0A0] uppercase tracking-[3px] mb-6">
              LEGAL
            </h4>
            <ul className="flex flex-col gap-4">
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(link => (
                <li key={link}>
                  <a href="#" className="font-inter text-[14px] text-[#A0A0A0] transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-[12px] text-[#A0A0A0]">
            &copy; 2025 SOLE//X. All rights reserved.
          </p>
          <p className="font-inter text-[12px] text-[#A0A0A0] flex items-center gap-2">
            MADE WITH PRECISION <span className="text-[#E8000D] animate-pulse">🔴</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
