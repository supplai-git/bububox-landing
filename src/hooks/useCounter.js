import { useEffect, useRef, useState } from 'react';

export function useCounter(target, { prefix = '', suffix = '', duration = 1500, locale = 'de-CH' } = {}) {
  const [display, setDisplay] = useState(prefix + '0' + suffix);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        obs.unobserve(el);
        const start = performance.now();
        (function update(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(prefix + Math.round(target * eased).toLocaleString(locale) + suffix);
          if (p < 1) requestAnimationFrame(update);
        })(performance.now());
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, prefix, suffix, duration, locale]);
  return { ref, display };
}
