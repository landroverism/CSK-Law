import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiArrowRight, PiPhone, PiWhatsappLogo } from "react-icons/pi";
import { FIRM } from "../data/firm";
import { scrollToSection } from "../lib/scroll";

/** Thin reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

/** Persistent call / consultation actions on small screens. */
export function MobileActionBar() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  // Reveal once the visitor scrolls past the first screen, so the bar never
  // covers the hero's own calls to action.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div className={`mobile-bar${visible ? " is-visible" : ""}`} role="region" aria-label="Quick contact">
      <a className="mobile-bar__btn" href={FIRM.phoneHref}>
        <PiPhone aria-hidden="true" />
        Call
      </a>
      {FIRM.whatsapp ? (
        <a
          className="mobile-bar__btn"
          href={`https://wa.me/${FIRM.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PiWhatsappLogo aria-hidden="true" />
          WhatsApp
        </a>
      ) : null}
      <Link
        to="/#contact"
        className="mobile-bar__btn mobile-bar__btn--primary"
        onClick={() => pathname === "/" && window.setTimeout(() => scrollToSection("contact"), 0)}
      >
        Book a Consultation
        <PiArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}
