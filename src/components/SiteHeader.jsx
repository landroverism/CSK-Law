import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiArrowRight, PiList, PiPhone, PiEnvelopeSimple, PiX } from "react-icons/pi";
import { FIRM, NAV_LINKS } from "../data/firm";
import { scrollToSection, scrollToTop } from "../lib/scroll";

export function BrandMark({ compact = false }) {
  return (
    <span className="brand">
      <span className="brand__mark" aria-hidden="true">
        CKS
      </span>
      {compact ? (
        <span className="brand__text">
          <span className="brand__name">Kipkemoi Advocates</span>
        </span>
      ) : (
        <span className="brand__text">
          <span className="brand__name brand__name--full">Collins Kipkemoi Sang</span>
          <span className="brand__name brand__name--short">Kipkemoi Advocates</span>
          <span className="brand__sub">&amp; Company Advocates</span>
        </span>
      )}
    </span>
  );
}

const SECTION_IDS = NAV_LINKS.filter((l) => l.id).map((l) => l.id);

/** Tracks which homepage section is currently in view. */
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") {
      setActive(null);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const isHome = pathname === "/";
  const activeSection = useActiveSection(isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change.
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, focus first link, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add("is-locked");
    const menu = menuRef.current;
    menu?.querySelector("a, button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menu) {
        const items = [...menu.querySelectorAll("a, button")];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (link) => {
    if (link.href === "/blog") {
      return pathname === "/blog" || (pathname.startsWith("/blog/") && !pathname.startsWith("/blog/panel"));
    }
    return isHome && link.id === activeSection;
  };

  // On the homepage, re-clicking a link for the current hash should still scroll.
  const onNavClick = useCallback(
    (link) => {
      setOpen(false);
      if (link.id && isHome) {
        window.setTimeout(() => scrollToSection(link.id), 0);
      } else if (link.href.startsWith("/blog")) {
        scrollToTop();
      }
    },
    [isHome]
  );

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}>
        <div className="site-header__inner wrap">
          <Link to="/" className="site-header__brand" aria-label={`${FIRM.short} — home`} onClick={() => isHome && scrollToTop()}>
            <BrandMark />
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={`site-nav__link${isActive(link) ? " is-active" : ""}`}
                    aria-current={isActive(link) ? (link.id ? "location" : "page") : undefined}
                    onClick={() => onNavClick(link)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Link
              to="/#contact"
              className="btn btn--lime btn--sm site-header__cta"
              onClick={() => onNavClick({ href: "/#contact", id: "contact" })}
            >
              <PiArrowRight className="btn__icon" aria-hidden="true" />
              Book a Consultation
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="menu-toggle__label">{open ? "Close" : "Menu"}</span>
              {open ? <PiX aria-hidden="true" /> : <PiList aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <nav className="mobile-menu__nav wrap" aria-label="Mobile">
          <ol className="mobile-menu__list">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} style={{ "--i": i }}>
                <Link to={link.href} className="mobile-menu__link" onClick={() => onNavClick(link)}>
                  <span className="mobile-menu__num">{String(i + 1).padStart(2, "0")}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ol>
          <div className="mobile-menu__foot">
            <Link
              to="/#contact"
              className="btn btn--lime btn--lg btn--block"
              onClick={() => onNavClick({ href: "/#contact", id: "contact" })}
            >
              <PiArrowRight className="btn__icon" aria-hidden="true" />
              Book a Consultation
            </Link>
            <a className="mobile-menu__contact" href={FIRM.phoneHref}>
              <PiPhone aria-hidden="true" /> {FIRM.phone}
            </a>
            <a className="mobile-menu__contact" href={`mailto:${FIRM.email}`}>
              <PiEnvelopeSimple aria-hidden="true" /> {FIRM.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
