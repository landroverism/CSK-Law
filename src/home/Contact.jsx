import { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useLocation } from "react-router-dom";
import {
  PiArrowRight,
  PiArrowUpRight,
  PiCaretDown,
  PiCheckCircle,
  PiCircleNotch,
  PiClock,
  PiEnvelopeSimple,
  PiMapPin,
  PiPhone,
  PiSealCheck,
  PiWarningCircle,
} from "react-icons/pi";
import { FIRM, PRACTICE_AREAS } from "../data/firm";
import { Reveal } from "../lib/reveal";
import SectionTag from "../components/SectionTag";

const EMPTY = { fname: "", lname: "", email: "", phone: "", practice: "", message: "", consent: false };
const FIELD_ORDER = ["fname", "lname", "email", "phone", "practice", "message", "consent"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

function validate(f) {
  const e = {};
  if (!f.fname.trim()) e.fname = "Please enter your first name.";
  if (!f.lname.trim()) e.lname = "Please enter your last name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address, e.g. name@example.com.";
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim()))
    e.phone = "Please enter a valid phone number, e.g. +254 700 000 000.";
  if (f.message.length > 3000) e.message = "Please keep your description under 3,000 characters.";
  if (!f.consent) e.consent = "Please confirm your consent so we can respond to your enquiry.";
  return e;
}

function Field({ id, label, optional, error, filled, children, hint }) {
  return (
    <div className={`field${error ? " is-invalid" : ""}${filled ? " is-filled" : ""}`}>
      <label className="field__label" htmlFor={id}>
        {label}
        {optional ? <span className="field__optional"> (optional)</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-error`}>
          <PiWarningCircle aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const location = useLocation();
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const formRef = useRef(null);
  const successRef = useRef(null);

  // Practice rows link here with { practice: "<title>" } to preselect the area.
  useEffect(() => {
    const practice = location.state?.practice;
    if (practice && PRACTICE_AREAS.some((p) => p.title === practice)) {
      setForm((f) => ({ ...f, practice }));
    }
  }, [location.key, location.state]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const errors = useMemo(() => validate(form), [form]);
  const show = (k) => (attempted || touched[k]) && errors[k];

  const set = (k) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    if (status === "error") setStatus("idle");
  };
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const describedBy = (k, hint) =>
    [show(k) ? `${k}-error` : null, hint && !show(k) ? `${k}-hint` : null].filter(Boolean).join(" ") || undefined;

  const submit = async (e) => {
    e.preventDefault();
    setAttempted(true);
    const firstInvalid = FIELD_ORDER.find((k) => errors[k]);
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: `${form.fname} ${form.lname}`,
          from_email: form.email,
          phone: form.phone || "Not provided",
          practice: form.practice || "Not specified",
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setTouched({});
    setAttempted(false);
    setStatus("idle");
  };

  const sending = status === "sending";
  const errorCount = attempted ? Object.keys(errors).length : 0;

  return (
    <section className="panel panel--beige contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <Reveal>
            <SectionTag n="05">Get in Touch</SectionTag>
            <h2 className="display display-l" id="contact-title">
              Start a Conversation
            </h2>
            <p className="contact__intro">
              Whether you're an individual navigating a personal legal matter or a corporation requiring strategic
              counsel — reach out. All consultations are handled in the strictest confidence.
            </p>
          </Reveal>

          <Reveal as="dl" className="contact-list" delay={80}>
            <div className="contact-list__row">
              <dt>
                <PiPhone aria-hidden="true" /> Telephone
              </dt>
              <dd>
                <a className="contact-list__big" href={FIRM.phoneHref}>
                  {FIRM.phone}
                </a>
              </dd>
            </div>
            <div className="contact-list__row">
              <dt>
                <PiEnvelopeSimple aria-hidden="true" /> Email
              </dt>
              <dd>
                <a className="contact-list__link" href={`mailto:${FIRM.email}`}>
                  {FIRM.email}
                </a>
              </dd>
            </div>
            <div className="contact-list__row">
              <dt>
                <PiMapPin aria-hidden="true" /> Address
              </dt>
              <dd>
                <address>
                  {FIRM.addressLines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
                <a className="link-arrow link-arrow--sm" href={FIRM.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Get directions
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  <PiArrowUpRight aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div className="contact-list__row">
              <dt>
                <PiClock aria-hidden="true" /> Hours
              </dt>
              <dd>{FIRM.hours}</dd>
            </div>
            <div className="contact-list__row">
              <dt>
                <PiSealCheck aria-hidden="true" /> LSK Reg.
              </dt>
              <dd>{FIRM.lsk}</dd>
            </div>
          </Reveal>
        </div>

        <Reveal className="contact__form-wrap" delay={120}>
          <div className="form-card">
            {status === "success" ? (
              <div className="form-success" role="status" tabIndex={-1} ref={successRef}>
                <span className="form-success__icon" aria-hidden="true">
                  <PiCheckCircle />
                </span>
                <h3 className="display form-success__title">Thank you.</h3>
                <p>We will be in touch within 24 hours.</p>
                <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} className="enquiry" onSubmit={submit} noValidate aria-describedby="enquiry-note">
                <div className="form-card__head">
                  <h3 className="form-card__title display">Make an Enquiry</h3>
                  <p className="form-card__req">All fields required unless marked optional.</p>
                </div>

                {errorCount > 0 ? (
                  <p className="form-alert form-alert--warn" role="alert">
                    <PiWarningCircle aria-hidden="true" />
                    Please review the {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`}.
                  </p>
                ) : null}

                <div className="enquiry__row">
                  <Field id="fname" label="First name" error={show("fname")} filled={!!form.fname}>
                    <input
                      id="fname"
                      name="fname"
                      className="input"
                      autoComplete="given-name"
                      value={form.fname}
                      onChange={set("fname")}
                      onBlur={blur("fname")}
                      aria-invalid={!!show("fname")}
                      aria-describedby={describedBy("fname")}
                      required
                    />
                  </Field>
                  <Field id="lname" label="Last name" error={show("lname")} filled={!!form.lname}>
                    <input
                      id="lname"
                      name="lname"
                      className="input"
                      autoComplete="family-name"
                      value={form.lname}
                      onChange={set("lname")}
                      onBlur={blur("lname")}
                      aria-invalid={!!show("lname")}
                      aria-describedby={describedBy("lname")}
                      required
                    />
                  </Field>
                </div>

                <div className="enquiry__row">
                  <Field id="email" label="Email address" error={show("email")} filled={!!form.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      className="input"
                      autoComplete="email"
                      value={form.email}
                      onChange={set("email")}
                      onBlur={blur("email")}
                      aria-invalid={!!show("email")}
                      aria-describedby={describedBy("email")}
                      required
                    />
                  </Field>
                  <Field id="phone" label="Phone number" optional error={show("phone")} filled={!!form.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      className="input"
                      autoComplete="tel"
                      placeholder="+254"
                      value={form.phone}
                      onChange={set("phone")}
                      onBlur={blur("phone")}
                      aria-invalid={!!show("phone")}
                      aria-describedby={describedBy("phone")}
                    />
                  </Field>
                </div>

                <Field id="enq-practice" label="Area of interest" optional filled={!!form.practice}>
                  <div className="select">
                    <select
                      id="enq-practice"
                      name="practice"
                      className="input"
                      value={form.practice}
                      onChange={set("practice")}
                    >
                      <option value="">Select a practice area</option>
                      {PRACTICE_AREAS.map((p) => (
                        <option key={p.slug} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                    <PiCaretDown className="select__icon" aria-hidden="true" />
                  </div>
                </Field>

                <Field
                  id="message"
                  label="Brief description"
                  optional
                  error={show("message")}
                  filled={!!form.message}
                  hint="Please share only a general outline. Avoid confidential details until we confirm engagement."
                >
                  <textarea
                    id="message"
                    name="message"
                    className="input input--area"
                    rows={5}
                    value={form.message}
                    onChange={set("message")}
                    onBlur={blur("message")}
                    aria-invalid={!!show("message")}
                    aria-describedby={describedBy("message", true)}
                  />
                </Field>

                <div className={`consent${show("consent") ? " is-invalid" : ""}`}>
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    className="checkbox"
                    checked={form.consent}
                    onChange={set("consent")}
                    onBlur={blur("consent")}
                    aria-invalid={!!show("consent")}
                    aria-describedby={show("consent") ? "consent-error" : undefined}
                    required
                  />
                  <label htmlFor="consent">
                    I consent to {FIRM.name} processing the personal data I provide to respond to this enquiry, in
                    line with the Kenya Data Protection Act, 2019.
                  </label>
                  {show("consent") ? (
                    <p className="field__error" id="consent-error">
                      <PiWarningCircle aria-hidden="true" />
                      {errors.consent}
                    </p>
                  ) : null}
                </div>

                <div className="enquiry__submit">
                  <button type="submit" className="btn btn--lime btn--lg" disabled={sending} aria-disabled={sending}>
                    {sending ? (
                      <>
                        <PiCircleNotch className="btn__icon spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <PiArrowRight className="btn__icon" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="sr-only" role="status" aria-live="polite">
                    {sending ? "Sending your enquiry…" : ""}
                  </p>
                </div>

                {status === "error" ? (
                  <p className="form-alert form-alert--error" role="alert">
                    <PiWarningCircle aria-hidden="true" />
                    <span>
                      Something went wrong. Please email us directly at{" "}
                      <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a> or call{" "}
                      <a href={FIRM.phoneHref}>{FIRM.phone}</a>.
                    </span>
                  </p>
                ) : null}

                <div className="enquiry__notes" id="enquiry-note">
                  <p>
                    <strong>Privacy.</strong> The details you submit are used to respond to your enquiry and are
                    handled in accordance with the Kenya Data Protection Act, 2019.
                  </p>
                  <p>
                    <strong>No advocate–client relationship.</strong> Submitting this form does not create an
                    advocate–client relationship, and nothing on this website constitutes legal advice.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
