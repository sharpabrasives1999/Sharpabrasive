"use client";

import { useState, type FormEvent } from "react";

const SALES_EMAIL = "sales@sharpabrasives.com";
const WHATSAPP = "919833460789";

const subjects = [
  "Product enquiry",
  "Price / quotation",
  "Dealer or distributor enquiry",
  "Bulk order",
  "Other",
];

type Fields = { name: string; mobile: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", mobile: "", email: "", subject: subjects[0], message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = f.mobile.replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(local)) e.mobile = "Enter a 10-digit mobile number.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  return e;
}

function compose(f: Fields) {
  const lines = [`Name: ${f.name.trim()}`, `Mobile: ${f.mobile.trim()}`];
  if (f.email.trim()) lines.push(`Email: ${f.email.trim()}`);
  lines.push(`Subject: ${f.subject}`, "", f.message.trim() || "(no message)");
  return lines.join("\n");
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<"" | "email" | "whatsapp">("");

  const set = (key: keyof Fields) => (ev: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: ev.target.value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const check = () => {
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = document.getElementById(`cf-${Object.keys(e)[0]}`);
      first?.focus();
      return false;
    }
    return true;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!check()) return;
    const subject = `FIRETECH ${fields.subject} – ${fields.name.trim()}`;
    window.location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose(fields))}`;
    setSent("email");
  };

  const onWhatsApp = () => {
    if (!check()) return;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`FIRETECH enquiry\n${compose(fields)}`)}`, "_blank", "noopener");
    setSent("whatsapp");
  };

  return (
    <form className="c-form" onSubmit={onSubmit} noValidate aria-label="Contact Sharp Abrasives">
      <p className="c-form-k">Send an enquiry</p>
      <div className="cf-row">
        <label className="cf-field" htmlFor="cf-name">
          <span>Name *</span>
          <input id="cf-name" name="name" autoComplete="name" value={fields.name} onChange={set("name")}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} placeholder="Your full name" />
          {errors.name ? <em id="cf-name-err">{errors.name}</em> : null}
        </label>
        <label className="cf-field" htmlFor="cf-mobile">
          <span>Mobile number *</span>
          <input id="cf-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" value={fields.mobile} onChange={set("mobile")}
            aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? "cf-mobile-err" : undefined} placeholder="+91 98xxx xxxxx" />
          {errors.mobile ? <em id="cf-mobile-err">{errors.mobile}</em> : null}
        </label>
      </div>
      <div className="cf-row">
        <label className="cf-field" htmlFor="cf-email">
          <span>Email</span>
          <input id="cf-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={set("email")}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} placeholder="you@company.com" />
          {errors.email ? <em id="cf-email-err">{errors.email}</em> : null}
        </label>
        <label className="cf-field" htmlFor="cf-subject">
          <span>Subject</span>
          <select id="cf-subject" name="subject" value={fields.subject} onChange={set("subject")}>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="cf-field" htmlFor="cf-message">
        <span>Message</span>
        <textarea id="cf-message" name="message" rows={4} value={fields.message} onChange={set("message")}
          placeholder="Wheel type, size and quantity you need" />
      </label>
      <div className="cta-row cf-actions">
        <button type="submit" className="btn btn-fire"><span>Send enquiry</span></button>
        <button type="button" className="btn btn-ghost" onClick={onWhatsApp}><span>Send on WhatsApp</span></button>
      </div>
      <p className="cf-note" role="status" aria-live="polite">
        {sent === "email"
          ? "Your email app has opened with the enquiry filled in. Press send there to reach our sales team."
          : sent === "whatsapp"
            ? "WhatsApp has opened with your enquiry. Press send there to reach our sales team."
            : "* Required fields."}
      </p>
    </form>
  );
}
