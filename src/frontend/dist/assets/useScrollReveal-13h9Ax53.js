import { r as reactExports } from "./index-P1Wew9P3.js";
function useScrollReveal(selector = ".reveal-on-scroll", threshold = 0.12) {
  const containerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const targets = Array.from(container.querySelectorAll(selector));
    if (targets.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold }
    );
    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [selector, threshold]);
  return containerRef;
}
function useCountUp(target, duration = 1e3, active = true) {
  const elRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!active || target === 0) return;
    const el = elRef.current;
    if (!el) return;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else {
        el.textContent = String(target);
        el.classList.add("count-highlight");
      }
    };
    requestAnimationFrame(tick);
  }, [target, duration, active]);
  return elRef;
}
export {
  useCountUp as a,
  useScrollReveal as u
};
