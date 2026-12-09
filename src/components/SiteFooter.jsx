import { Link, useLocation } from "react-router-dom";
import { PiArrowRight, PiArrowUpRight } from "react-icons/pi";
import { FIRM, NAV_LINKS, PRACTICE_AREAS } from "../data/firm";
import { scrollToSection } from "../lib/scroll";
import { LegalObjectsRow } from "./Illustrations";

export default function SiteFooter() {
  const { pathname } = useLocation();
  const onHashClick = (id) => {
    if (pathname === "/" && id) window.setTimeout(() => scrollToSection(id), 0);
  };
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer on-dark" aria-labelledby="footer-heading">
      <div className="wrap">
        <div className="site-footer__top">
          <h2 id="footer-heading" className="site-footer__statement display">
            Justice. Integrity. <span className="text-lime">Excellence.</span>
          </h2>
          <Link
            to="/#contact"
            className="btn btn--lime btn--lg"
            onClick={() => onHashClick("contact")}
          >
            <PiArrowRight className="btn__icon" aria-hidden="true" />
            Book a Consultation
          </Link>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <p className="site-footer__name">{FIRM.name}</p>
            <p className="site-footer__blurb">{FIRM.blurb}</p>
            <ul className="site-footer__contact">
              <li>
                <span className="micro">Telephone</span>
                <a href={FIRM.phoneHref}>{FIRM.phone}</a>
              </li>
              <li>
                <span className="micro">Email</span>
                <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
              </li>
              <li>
                <span className="micro">Office</span>
                <a href={FIRM.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {FIRM.address}
                  <PiArrowUpRight aria-hidden="true" className="inline-icon" />
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <nav className="site-footer__col" aria-label="Practice areas">
            <h3 className="micro site-footer__col-title">Practice Areas</h3>
            <ul>
              {PRACTICE_AREAS.map((p) => (
                <li key={p.slug}>
                  <Link to="/#practice" state={{ practice: p.slug }} onClick={() => onHashClick("practice")}>
                    {p.short}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__col" aria-label="The firm">
            <h3 className="micro site-footer__col-title">The Firm</h3>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} onClick={() => onHashClick(l.id)}>
                    {l.label === "About" ? "About Us" : l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <LegalObjectsRow className="site-footer__objects" />

      <div className="wrap site-footer__bottom">
        <p>
          © {year} {FIRM.name}. All rights reserved.
        </p>
        <p>
          LSK Reg. No. {FIRM.lsk} · {FIRM.city}
        </p>
      </div>
    </footer>
  );
}
