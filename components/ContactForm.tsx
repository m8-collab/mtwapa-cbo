"use client";
import { useRef, useState } from "react";
import { site } from "@/lib/site";
import { sanitizeText } from "@/lib/security";

type Field = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const last = useRef(0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get("website")) return; // honeypot: bots fill this hidden field
    const v = (k: Field) => sanitizeText(String(d.get(k) ?? ""), k === "message" ? 2000 : 150);
    const errs: Errors = {};
    if (v("name").length < 2 || v("name").length > 100) errs.name = "Enter your name (2 to 100 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs.email = "Enter a valid email address.";
    if (v("subject").length < 2 || v("subject").length > 150) errs.subject = "Enter a subject (2 to 150 characters).";
    if (v("message").length < 10 || v("message").length > 2000) errs.message = "Write 10 to 2000 characters.";
    setErrors(errs);
    if (Object.keys(errs).length || Date.now() - last.current < 10000) return;
    last.current = Date.now();
    const body = { name: v("name"), email: v("email"), subject: v("subject"), message: v("message") };
    if (!site.formEndpoint) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(body.subject)}&body=${encodeURIComponent(`${body.message}\n\n${body.name} (${body.email})`)}`;
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field = (id: Field, label: string, area = false) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {area ? <textarea id={id} name={id} rows={5} aria-invalid={!!errors[id]} aria-describedby={`${id}-err`} /> : <input id={id} name={id} type={id === "email" ? "email" : "text"} aria-invalid={!!errors[id]} aria-describedby={`${id}-err`} />}
      <p id={`${id}-err`} className="err" aria-live="polite">{errors[id]}</p>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="form">
      {field("name", "Your name")}
      {field("email", "Email address")}
      {field("subject", "Subject")}
      {field("message", "Message", true)}
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message"}</button>
      <p aria-live="polite" className="small">
        {status === "sent" && "Thank you. We will reply within two working days."}
        {status === "error" && `Sorry, that did not send. Please email ${site.email}.`}
      </p>
    </form>
  );
}
