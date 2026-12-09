import { CREDIBILITY } from "../data/firm";
import { Reveal } from "../lib/reveal";

export default function Credibility() {
  return (
    <section className="cred" aria-label="Firm at a glance">
      <div className="wrap">
        <ul className="cred__list">
          {CREDIBILITY.map((c, i) => (
            <Reveal as="li" key={c.label} className="cred__item" delay={i * 70}>
              <span className="cred__value display">{c.value}</span>
              <span className="cred__label">{c.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
