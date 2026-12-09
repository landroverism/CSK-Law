import { Link, useNavigate } from "react-router-dom";
import { PiArrowDown, PiArrowRight, PiBuildingsLight, PiHouseLineLight, PiScrollLight } from "react-icons/pi";
import { HeroIllustration } from "../components/Illustrations";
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
        <HeroIllustration className="hero__svg" />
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
    </section>
  );
}
