import { useEffect, useRef, useState } from "react";
import { PiArrowUpRight, PiEnvelopeSimple, PiX } from "react-icons/pi";
import { SUPPORT_TEAM, TEAM } from "../data/firm";
import { Reveal } from "../lib/reveal";
import SectionTag from "../components/SectionTag";

export function Portrait({ person, className = "" }) {
  if (!person.photo) {
    return (
      <div className={`portrait portrait--initials ${className}`} role="img" aria-label={`${person.name} — initials`}>
        <span className="portrait__initials display" aria-hidden="true">
          {person.initials}
        </span>
        <span className="portrait__rings" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className={`portrait ${className}`}>
      <picture>
        <source srcSet={person.photo} type="image/webp" />
        <img
          src={person.photoFallback || person.photo}
          alt={`Portrait of ${person.name}`}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: person.photoPosition || "50% 20%" }}
        />
      </picture>
    </div>
  );
}

function Tags({ tags }) {
  return (
    <ul className="tags" aria-label="Areas of focus">
      {tags.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProfileDialog({ person, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (person && !dialog.open) {
      dialog.showModal();
      dialog.querySelector(".profile-dialog__close")?.focus();
    }
    if (!person && dialog.open) dialog.close();
  }, [person]);

  return (
    <dialog
      ref={ref}
      className="profile-dialog"
      aria-labelledby="profile-dialog-name"
      onClose={onClose}
      onClick={(e) => {
        // Close when the backdrop (the dialog element itself) is clicked.
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {person ? (
        <div className="profile-dialog__inner">
          <button
            type="button"
            className="icon-btn profile-dialog__close"
            onClick={() => ref.current?.close()}
          >
            <PiX aria-hidden="true" />
            <span className="sr-only">Close profile</span>
          </button>
          <Portrait person={person} className="profile-dialog__portrait" />
          <div className="profile-dialog__body">
            <p className="role-pill">{person.role}</p>
            <h2 className="display profile-dialog__name" id="profile-dialog-name">
              {person.name}
            </h2>
            <p className="person__qual">{person.qual}</p>
            {person.email ? (
              <a className="person__email" href={`mailto:${person.email}`}>
                <PiEnvelopeSimple aria-hidden="true" />
                {person.email}
              </a>
            ) : null}
            <div className="profile-dialog__bio">
              {person.bio.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <Tags tags={person.tags} />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function AdvocateCard({ person, onOpen, delay }) {
  const firstPara = person.bio.split("\n\n")[0];
  const isLong = person.bio.length > 420;
  return (
    <Reveal as="article" className="person person--lead" delay={delay} aria-labelledby={`p-${person.initials}`}>
      <Portrait person={person} className="person__portrait" />
      <div className="person__body">
        <p className="role-pill">{person.role}</p>
        <h3 className="display person__name" id={`p-${person.initials}`}>
          {person.name}
        </h3>
        <p className="person__qual">{person.qual}</p>
        <p className={`person__bio${isLong ? " is-clamped" : ""}`}>{firstPara}</p>
        <Tags tags={person.tags} />
        <div className="person__actions">
          {person.email ? (
            <a className="person__email" href={`mailto:${person.email}`}>
              <PiEnvelopeSimple aria-hidden="true" />
              <span>{person.email}</span>
            </a>
          ) : null}
          <button type="button" className="link-arrow link-arrow--sm" onClick={() => onOpen(person)}>
            Read full profile
            <span className="sr-only">: {person.name}</span>
            <PiArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </Reveal>
  );
}

function SupportCard({ person, onOpen, delay }) {
  return (
    <Reveal as="article" className="person person--support" delay={delay} aria-labelledby={`s-${person.initials}`}>
      <Portrait person={person} className="person__portrait" />
      <div className="person__body">
        <h4 className="person__name person__name--sm display" id={`s-${person.initials}`}>
          {person.name}
        </h4>
        <p className="person__role">{person.role}</p>
        <p className="person__qual">{person.qual}</p>
        <button type="button" className="link-arrow link-arrow--sm" onClick={() => onOpen(person)}>
          Read profile
          <span className="sr-only">: {person.name}</span>
          <PiArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </Reveal>
  );
}

export default function Team() {
  const [person, setPerson] = useState(null);

  return (
    <section className="panel panel--white team" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <div className="team__head">
          <Reveal>
            <SectionTag n="03">Our People</SectionTag>
            <h2 className="display display-l" id="team-title">
              Meet the Team
            </h2>
          </Reveal>
          <Reveal as="p" className="team__intro" delay={80}>
            A team of dedicated advocates committed to delivering outstanding legal outcomes with professionalism,
            integrity, and genuine care for every client.
          </Reveal>
        </div>

        <h3 className="rule-heading">
          <span>Advocates</span>
        </h3>
        <div className="team__leads">
          {TEAM.map((m, i) => (
            <AdvocateCard key={m.name} person={m} onOpen={setPerson} delay={i * 90} />
          ))}
        </div>

        <h3 className="rule-heading">
          <span>Firm Support &amp; Research</span>
        </h3>
        <div className="team__support">
          {SUPPORT_TEAM.map((m, i) => (
            <SupportCard key={m.name} person={m} onOpen={setPerson} delay={i * 70} />
          ))}
        </div>
      </div>

      <ProfileDialog person={person} onClose={() => setPerson(null)} />
    </section>
  );
}
