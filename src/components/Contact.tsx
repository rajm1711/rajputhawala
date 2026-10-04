"use client";
import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";
import { personalDetails } from "@/data/resumeData";
import BudgetSelect from "./BudgetSelect";
export default function Contact() {
  const [kind, setKind] = useState("Freelance project");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
      budget:
        kind === "Job opportunity" ? "Not applicable" : form.get("budget"),
      inquiryType: kind,
      website: form.get("website"),
    };
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(
          data.error ||
            "Your message could not be sent. Please try again or email me directly.",
        );
      setSubmitted(true);
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (err) {
      setError(
        err instanceof Error && err.name === "TimeoutError"
          ? "The request took too long. Delivery is uncertain; please email me directly before retrying."
          : err instanceof TypeError
            ? "The connection was interrupted. Please check your connection and try again, or email me directly."
            : err instanceof Error
              ? err.message
              : "Your message could not be sent. Please email me directly.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <section className="container contact-layout">
      <div className="contact-intro">
        <h1>
          Good things start
          <br />
          <em>with a hello.</em>
        </h1>
        <p>
          Tell me what you’re working on, where you’d like to take it, and how I
          can help. A rough idea is a perfectly good place to start.
        </p>
        <div className="contact-direct">
          <a href={`mailto:${personalDetails.email}`}>
            {personalDetails.email}
          </a>
          <a
            className="text-link"
            href={`tel:${personalDetails.phone.replace(/\s/g, "")}`}
          >
            {personalDetails.phone}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <span>Based in Surat, India · India Standard Time</span>
        </div>
        <div className="contact-aside-note">
          <p>
            Hiring for your team? I’m open to the right developer role, too.{" "}
            <Link href="/about#experience">Explore my experience</Link> or
            choose “Job opportunity” in the form.
          </p>
        </div>
      </div>
      <div>
        {submitted ? (
          <div
            className="form-success"
            ref={successRef}
            tabIndex={-1}
            role="status"
          >
            <Check size={30} aria-hidden="true" />
            <h2>Thanks for reaching out.</h2>
            <p>
              Your message has been sent. I’ll review the details and reply to
              the email address you provided.
            </p>
            <button
              className="button button-secondary"
              onClick={() => setSubmitted(false)}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit} aria-busy={loading}>
            <fieldset disabled={loading}>
              <legend>I’m getting in touch about</legend>
              <div className="inquiry-types">
                {["Freelance project", "Job opportunity"].map((value) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="inquiryType"
                      value={value}
                      checked={kind === value}
                      onChange={() => setKind(value)}
                    />
                    {value}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  minLength={2}
                  maxLength={100}
                  required
                  disabled={loading}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  maxLength={254}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            {kind === "Freelance project" && (
              <div className="form-field">
                <label id="contact-budget-label" htmlFor="contact-budget">
                  Estimated budget <span>(optional, USD)</span>
                </label>
                <BudgetSelect disabled={loading} />
              </div>
            )}
            <div className="form-field">
              <label htmlFor="contact-message">
                {kind === "Job opportunity"
                  ? "Tell me about the role"
                  : "Tell me about your project"}{" "}
                <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                minLength={10}
                maxLength={5000}
                placeholder={
                  kind === "Job opportunity"
                    ? "The role, your team, and what you’re looking for…"
                    : "What are you building? Any goals, links, or timelines I should know about?"
                }
                required
                disabled={loading}
              />
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="button" type="submit" disabled={loading}>
              {loading ? "Sending your message…" : "Send message"}
              <Send size={16} aria-hidden="true" />
            </button>
            <p className="form-help">
              Required fields are marked *. Your details are used to respond to
              this inquiry.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
