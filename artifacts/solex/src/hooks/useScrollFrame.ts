import { useState, useEffect, RefObject } from "react";

export function useScrollFrame(
  sectionRef: RefObject<HTMLElement | null>,
  totalFrames: number = 61
) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            // Start when top of section hits top of viewport
            const scrolled = window.scrollY - sectionRef.current.offsetTop;
            
            if (scrolled >= 0) {
              const newIndex = Math.min(
                Math.max(Math.floor(scrolled / 100), 0),
                totalFrames - 1
              );
              setFrameIndex(newIndex);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionRef, totalFrames]);

  return frameIndex;
}
