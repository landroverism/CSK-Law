import { Link, useNavigate } from "react-router-dom";
import {
  PiArrowDown,
  PiArrowRight,
  PiBuildingsLight,
  PiHouseLineLight,
  PiScalesLight,
  PiScrollLight,
} from "react-icons/pi";
import { FIRM } from "../data/firm";
import { scrollToSection, scrollToTop } from "../lib/scroll";

const CHIPS = [
  { label: ["Succession", "& Estates"], Icon: PiScrollLight, cls: "hero-chip--a" },
  { label: ["Property &", "Conveyancing"], Icon: PiHouseLineLight, cls: "hero-chip--b" },
  { label: ["Company &", "Corporate"], Icon: PiBuildingsLight, cls: "hero-chip--c" },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__art" aria-hidden="true">
        {/* Photos (Unsplash License): Lady Justice by Iryna Limborska — https://unsplash.com/photos/P75RDoDuhtA ;
            colonnade by rhayader — https://unsplash.com/photos/KMTBaNMU2Y4 */}
        <div className="hero-frame hero-frame--main">
          <img
            src="/photos/web/hero-justice.webp"
            alt=""
            width="1100"
            height="1466"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero-frame hero-frame--sub">
          <img src="/photos/web/hero-colonnade.webp" alt="" width="640" height="1138" decoding="async" />
        </div>
        <div className="hero-seal">
          <svg viewBox="0 0 120 120" className="hero-seal__ring">
            <defs>
              <path id="hero-seal-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
            </defs>
            <text>
              <textPath href="#hero-seal-path" textLength="286" lengthAdjust="spacing">
                {`${FIRM.short} · Nairobi · Est. ${FIRM.founded} · `}
              </textPath>
            </text>
          </svg>
          <PiScalesLight className="hero-seal__icon" />
        </div>
        {CHIPS.map(({ label, Icon, cls }) => (
          <span key={cls} className={`hero-chip ${cls}`}>
            <span className="hero-chip__text">
              {label[0]}
              <br />
              {label[1]}
              <span className="hero-chip__dot" />
            </span>
            <span className="hero-chip__thumb">
              <Icon />
            </span>
          </span>
        ))}
      </div>

      <div className="wrap hero__content">
        <div className="hero__panel on-dark">
          {/* Crossfading backdrop: scales of justice ↔ law books (CSS-only, see .hero__slide). */}
          <div className="hero__slides" aria-hidden="true">
            <img
              className="hero__slide"
              src="/photos/web/hero-bg-scale.webp"
              alt=""
              width="736"
              height="1308"
              decoding="async"
            />
            <img
              className="hero__slide"
              src="/photos/web/hero-bg-books.webp"
              alt=""
              width="736"
              height="1104"
              decoding="async"
            />
          </div>
          <p className="eyebrow hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Nairobi, Kenya · Est. 2025
          </p>

          <h1 className="hero__title display" id="hero-title">
            <span className="hero__line">
              <span>Justice.</span>
            </span>
            <span className="hero__line">
              <span>
                <span className="hero__mark" aria-hidden="true">
                  <PiArrowDown />
                </span>
                {/* Discreet entry to the private blog workspace (existing behaviour). */}
                <span
                  className="hero__integrity"
                  onClick={() => {
                    scrollToTop();
                    navigate("/blog/panel");
                  }}
                >
                  Integrity.
                </span>
              </span>
            </span>
            <span className="hero__line">
              <span>Excellence.</span>
            </span>
          </h1>

          <div className="hero__foot">
            <p className="hero__lead">
              A full-service law firm delivering sophisticated legal counsel to individuals, corporations, and
              institutions across Kenya and the East African region.
            </p>
            <div className="hero__ctas">
              <Link
                to="/#contact"
                className="btn btn--lime btn--xl"
                onClick={() => window.setTimeout(() => scrollToSection("contact"), 0)}
              >
                <PiArrowRight className="btn__icon" aria-hidden="true" />
                Book a Consultation
              </Link>
              <Link
                to="/#practice"
                className="link-arrow"
                onClick={() => window.setTimeout(() => scrollToSection("practice"), 0)}
              >
                Explore Practice Areas
                <PiArrowDown aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
