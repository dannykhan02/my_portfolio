"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Shared by the two About scenes. They play by default, start still for people (or phones on
// battery saver) that ask for reduced motion, and always have a button to change that.
export function useMotion<T extends Element>() {
  const ref = useRef<T>(null);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    if (!ref.current || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const toggle = useCallback(() => setPlaying((p) => !p), []);
  return { ref, playing, running: playing && visible, toggle };
}
