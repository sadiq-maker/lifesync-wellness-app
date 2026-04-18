import { useEffect, useRef } from "react";

/**
 * useScrollReveal — attaches an IntersectionObserver to a container ref.
 * All child elements matching `selector` inside that container that have
 * the `.reveal-on-scroll` class will receive `.in-view` when they cross
 * the viewport threshold, triggering the CSS transition defined in
 * index.css.
 */
export function useScrollReveal<T extends Element = HTMLDivElement>(
  selector = ".reveal-on-scroll",
  threshold = 0.12,
) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targets = Array.from(container.querySelectorAll<Element>(selector));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target); // fire once
          }
        }
      },
      { threshold },
    );

    for (const el of targets) observer.observe(el);

    return () => observer.disconnect();
  }, [selector, threshold]);

  return containerRef;
}

/**
 * useCountUp — animates a number from 0 to `target` using rAF.
 * Returns a ref to attach to any DOM element whose textContent will be
 * updated. The animation runs once on mount when `active` is true.
 */
export function useCountUp(target: number, duration = 1000, active = true) {
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active || target === 0) return;
    const el = elRef.current;
    if (!el) return;

    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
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
