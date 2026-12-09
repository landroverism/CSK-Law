import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiArrowRight, PiPlus } from "react-icons/pi";
import { PRACTICE_AREAS } from "../data/firm";
import { Reveal } from "../lib/reveal";
import { scrollToSection } from "../lib/scroll";
import SectionTag from "../components/SectionTag";

export default function Practice() {
  const location = useLocation();
  const [open, setOpen] = useState(PRACTICE_AREAS[0].slug);
  const [preview, setPreview] = useState(null);

  // Footer links pass { practice: slug } so the matching row opens.
  useEffect(() => {
    const slug = location.state?.practice;
    if (slug && PRACTICE_AREAS.some((p) => p.slug === slug)) setOpen(slug);
  }, [location.key, location.state]);

  const activeSlug = preview || open || PRACTICE_AREAS[0].slug;
  const activeIndex = Math.max(0, PRACTICE_AREAS.findIndex((p) => p.slug === activeSlug));
  const active = PRACTICE_AREAS[activeIndex];
  const ActiveIcon = active.Icon;

  return (
    <section className="panel panel--lime practice" id="practice" aria-labelledby="practice-title">
      <div className="wrap practice__grid">
        <div className="practice__aside">
          <div className="practice__sticky">
            <Reveal>
              <SectionTag n="02">What We Do</SectionTag>
              <h2 className="display display-l" id="practice-title">
                Our Practice Areas
              </h2>
              <p className="practice__intro">
                Comprehensive legal services across eight disciplines, delivering expert guidance at every stage.
              </p>
            </Reveal>

            <div className="practice-card" aria-hidden="true">
              <div className="practice-card__top">
                <span className="practice-card__count display">
                  {String(activeIndex + 1).padStart(2, "0")}
                  <span>/08</span>
                </span>
              </div>
              <div className="practice-card__icon" key={active.slug}>
                <ActiveIcon />
              </div>
              <p className="practice-card__title display">{active.title}</p>
            </div>
          </div>
        </div>

        <ol className="practice-list" onMouseLeave={() => setPreview(null)}>
          {PRACTICE_AREAS.map((p, i) => {
            const isOpen = open === p.slug;
            const panelId = `practice-panel-${p.slug}`;
            const btnId = `practice-btn-${p.slug}`;
            const Icon = p.Icon;
            return (
              <Reveal
                as="li"
                key={p.slug}
                className={`practice-row${isOpen ? " is-open" : ""}`}
                delay={i * 40}
                onMouseEnter={() => setPreview(p.slug)}
              >
                <h3 className="practice-row__heading">
                  <button
                    type="button"
                    id={btnId}
                    className="practice-row__btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : p.slug)}
                    onFocus={() => setPreview(p.slug)}
                  >
                    <span className="practice-row__n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="practice-row__title">{p.title}</span>
                    <span className="practice-row__toggle" aria-hidden="true">
                      <PiPlus />
                    </span>
                  </button>
                </h3>
                <div
                  className="practice-row__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  inert={!isOpen}
                >
                  <div className="practice-row__panel-inner">
                    <div className="practice-row__body">
                      <span className="practice-row__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <p>{p.desc}</p>
                      <Link
                        to="/#contact"
                        state={{ practice: p.title }}
                        className="link-arrow link-arrow--sm"
                        onClick={() => window.setTimeout(() => scrollToSection("contact"), 0)}
                      >
                        Enquire about this matter
                        <span className="sr-only">: {p.title}</span>
                        <PiArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
