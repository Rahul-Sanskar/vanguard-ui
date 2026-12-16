import React, { useEffect, useState } from 'react';

/**
 * Exact Anduril initial acid-lime (#DFF140) top progress bar with glow tip.
 */
export function LoadingBar() {
  const [progress, setProgress] = useState(12);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(68), 90);
    const t2 = setTimeout(() => setProgress(100), 380);
    const t3 = setTimeout(() => setDone(true), 780);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed top-0 left-0 w-full h-[3px] z-[10001] pointer-events-none transition-opacity duration-300"
      style={{ opacity: progress === 100 ? 0 : 1 }}
    >
      <div
        className="h-full bg-[#dff140] relative transition-transform duration-500 ease-out"
        style={{ transform: `translate3d(${progress - 100}%, 0, 0)` }}
      >
        <div
          className="absolute right-0 top-0 w-24 h-full"
          style={{
            boxShadow: '0 0 12px #dff140, 0 0 5px #dff140',
            transform: 'rotate(3deg) translate(0px, -4px)',
          }}
        />
      </div>
    </div>
  );
}
