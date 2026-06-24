import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  
  // Track mouse coordinates
  const mouse = useRef({ x: 0, y: 0 });
  
  // Track rendered positions
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Hide on mobile/touch
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onMouseHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.closest('a') || target.closest('button') || target.closest('[role="button"]');
      
      if (isClickable) {
        dotRef.current?.classList.add('scale-[1.66]');
        ringRef.current?.classList.add('scale-[1.66]');
      } else {
        dotRef.current?.classList.remove('scale-[1.66]');
        ringRef.current?.classList.remove('scale-[1.66]');
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseHover);

    let rafId: number;

    const render = () => {
      // Linear interpolation (lerp)
      dotPos.current.x += (mouse.current.x - dotPos.current.x) * 0.2;
      dotPos.current.y += (mouse.current.y - dotPos.current.y) * 0.2;
      
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseHover);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div 
        ref={ringRef}
        className="fixed top-0 left-0 w-[30px] h-[30px] rounded-full border border-[rgba(232,0,13,0.5)] pointer-events-none z-[10000] transition-transform duration-100 ease-out origin-center"
        style={{ willChange: 'transform' }}
      />
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-[12px] h-[12px] rounded-full bg-[#E8000D] pointer-events-none z-[10000] transition-transform duration-100 ease-out origin-center"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
