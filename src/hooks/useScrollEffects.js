import { useEffect } from "react";

// Sets --p (reading progress) on <html> and --void (0..1) on the alley section.
export default function useScrollEffects(stretchRef) {
  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--p", max > 0 ? scrollY / max : 0);
      const el = stretchRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = (innerHeight * 0.5 - r.top) / (r.height - innerHeight * 0.4);
      el.style.setProperty("--void", Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [stretchRef]);
}
