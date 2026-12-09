import { Link } from "react-router-dom";
import { PiArrowRight, PiSealCheckLight } from "react-icons/pi";
import { FIRM, WHY_ITEMS } from "../data/firm";
import { Reveal } from "../lib/reveal";
import { scrollToSection } from "../lib/scroll";
import SectionTag from "../components/SectionTag";

export default function WhyUs() {
  return (
    <section className="panel panel--black why on-dark" id="why" aria-labelledby="why-title">
      <div className="dot-grid" aria-hidden="true" />
      <div className="wrap why__inner">
        <Reveal className="section-head section-head--right">
          <SectionTag n="04">Why Choose Us</SectionTag>
          <h2 className="display display-l" id="why-title">
            Built on <span className="text-lime">Principle</span>
            <br className="br-md" /> and Proven <span className="text-lime">Expertise</span>
          </h2>
        </Reveal>

        <div className="why__grid">
          <Reveal as="figure" className="why__quote">
            <blockquote className="serif">
              <p>“We pursue every matter with the full force of our expertise and character.”</p>
            </blockquote>
            <figcaption>
              <span className="why__quote-name">Collins Kipkemoi Sang</span>
              <span className="micro">Managing Partner</span>
            </figcaption>
            <p className="registration">
              <PiSealCheckLight aria-hidden="true" />
              <span>
                <span className="micro">LSK Registration No.</span>
                <span className="registration__no">{FIRM.lsk}</span>
              </span>
            </p>
          </Reveal>

          <ol className="why__list">
            {WHY_ITEMS.map((w, i) => (
              <Reveal as="li" className="why__item" key={w.title} delay={i * 80}>
                <span className="why__n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="why__title">{w.title}</h3>
                <p className="why__desc">{w.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="why__cta">
          <p className="display why__cta-text">Every matter begins with a conversation.</p>
          <Link
            to="/#contact"
            className="btn btn--lime btn--xl"
            onClick={() => window.setTimeout(() => scrollToSection("contact"), 0)}
          >
            <PiArrowRight className="btn__icon" aria-hidden="true" />
            Book a Consultation
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
