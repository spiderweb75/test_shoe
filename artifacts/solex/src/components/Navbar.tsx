import { useState, useEffect } from "react";
import { Link } from "wouter";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Features", href: "#features" },
    { name: "Specs", href: "#specs" },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 transform translate-y-0 ${
          scrolled 
            ? "bg-[#050505]/85 backdrop-blur-xl border-b border-[#E8000D]/35" 
            : "bg-[#050505]/50 backdrop-blur-md border-b border-[#E8000D]/15"
        }`}
        style={{ animation: 'slideDown 0.5s ease-out 0.2s both' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-orbitron font-black text-xl text-white tracking-wider flex items-center" style={{ textShadow: '0 0 10px rgba(232,0,13,0.4)' }}>
            SOLE<span className="text-[#E8000D]">//</span>X
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="font-rajdhani font-semibold text-[15px] uppercase text-[#A0A0A0] hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#E8000D] transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a 
              href="#pricing"
              className="bg-[#E8000D] text-white font-rajdhani font-bold text-[13px] uppercase tracking-[2px] px-6 py-2.5 transition-all duration-300 hover:bg-[#FF1A24] hover:-translate-y-[2px] active:translate-y-0 hover:shadow-[0_0_20px_rgba(232,0,13,0.5)]"
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
              data-testid="link-buy-now-nav"
            >
              BUY NOW
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden flex flex-col gap-1.5 p-2 z-[10001]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <span className={`w-6 h-[2px] bg-[#E8000D] transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
            <span className={`w-6 h-[2px] bg-[#E8000D] transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[2px] bg-[#E8000D] transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-[#050505]/95 backdrop-blur-2xl z-[10000] flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8 text-center">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="font-rajdhani font-bold text-3xl uppercase text-white tracking-widest"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#pricing"
            className="mt-8 bg-[#E8000D] text-white font-rajdhani font-bold text-xl uppercase tracking-[3px] px-10 py-4"
            style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}
            onClick={() => setMobileMenuOpen(false)}
          >
            BUY NOW
          </a>
        </div>
      </div>
    </>
  );
}
