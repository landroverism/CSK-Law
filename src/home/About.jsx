import { DIFFERENTIATORS, FIRM } from "../data/firm";
import { Reveal } from "../lib/reveal";
import SectionTag from "../components/SectionTag";
import { ColonnadeIllustration } from "../components/Illustrations";

export default function About() {
  return (
    <section className="panel panel--white about" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal className="section-head">
          <SectionTag n="01">Our Firm</SectionTag>
          <h2 className="display display-l about__title" id="about-title">
            A Trusted Partner <br className="br-md" />
            in Legal <span className="highlight">Excellence</span>
          </h2>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__visual" delay={80}>
            <div className="visual-card visual-card--dark visual-card--photo">
              {/* Nairobi CBD skyline — photo by Jay Omari on Unsplash (Unsplash License):
                  https://unsplash.com/photos/nairobi-skyline-with-modern-glass-skyscrapers-gi7vWlzNGOc */}
              <img
                className="visual-card__photo"
                src="/photos/web/nairobi-skyline.webp"
                alt=""
                width="900"
                height="1125"
                loading="lazy"
                decoding="async"
              />
              <span className="visual-card__label micro">Est. {FIRM.founded}</span>
              <ColonnadeIllustration className="visual-card__art" />
              <span className="visual-card__caption">
                <span className="micro">Headquartered in</span>
                <span className="visual-card__place display">{FIRM.city}</span>
              </span>
            </div>
          </Reveal>

          <div className="about__copy">
            <Reveal as="p" className="lead about__lead">
              Collins Kipkemoi Sang &amp; Company Advocates is a full-service law firm headquartered in Nairobi,
              Kenya. Founded by Managing Partner Collins Kipkemoi Sang, the firm delivers{" "}
              <strong>sophisticated legal services</strong> spanning commercial law, property, corporate advisory,
              and complex litigation.
            </Reveal>
            <Reveal as="p" className="about__body" delay={60}>
              We combine deep local expertise with an international outlook — our attorneys are trained in leading
              institutions, and our practice regularly serves both domestic and international clients navigating
              Kenya's legal landscape.
            </Reveal>

            <Reveal as="figure" className="motto" delay={120}>
              <blockquote className="motto__quote serif">
                <p>“Let justice roll on like a river, righteousness like a never-failing stream.”</p>
              </blockquote>
              <figcaption className="motto__cite micro">Amos 5:24 · Firm Motto</figcaption>
            </Reveal>
          </div>
        </div>

        <ol className="diff">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal as="li" className="diff__item" key={d.n} delay={i * 80}>
              <span className="diff__n display">{d.n}</span>
              <h3 className="diff__title">{d.title}</h3>
              <p className="diff__desc">{d.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
