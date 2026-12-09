import { useEffect, useRef } from "react";

// One shared IntersectionObserver for every [data-reveal] element.
// Elements are only hidden when <html> carries the "motion-ok" class (set in
// main.jsx when the user has not requested reduced motion), so content is
// always visible without JS or with reduced motion.
// The "shown" flag is a separate attribute (data-revealed), not a class: React
// rewrites className whenever a component's classes change (e.g. an accordion
// row opening), which would wipe a class added here and hide the element again.
let observer = null;

function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  return observer;
}

export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = getObserver();
    if (!io) {
      el.setAttribute("data-revealed", "");
      return undefined;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return ref;
}

export function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? { ...style, "--reveal-delay": `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
