import { useState, useEffect } from "react";

export function useFramePreloader(totalFrames: number = 61) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const loadPromises: Promise<void>[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const paddedNum = i.toString().padStart(3, "0");
      const src = `/frames/ezgif-frame-${paddedNum}.jpg`;

      const p = new Promise<void>((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          loadedCount++;
          setProgress(Math.round((loadedCount / totalFrames) * 100));
          resolve();
        };
        img.onerror = () => {
          // Resolve anyway to prevent hanging
          loadedCount++;
          setProgress(Math.round((loadedCount / totalFrames) * 100));
          resolve();
        };
      });
      loadPromises.push(p);
    }

    Promise.all(loadPromises).then(() => {
      setLoaded(true);
    });
  }, [totalFrames]);

  return { loaded, progress };
}
