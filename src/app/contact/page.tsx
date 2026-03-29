"use client";

import { useState } from "react";

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-cream min-h-screen flex items-center justify-center pt-24 pb-20">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-6">
          Coming Soon
        </p>
        <h1 className="font-display text-[clamp(32px,5vw,56px)] font-light leading-[1.1] text-navy mb-6">
          We&rsquo;re Building
          <br />
          Something <span className="text-gold">Extraordinary</span>
        </h1>
        <p className="font-body text-lg leading-relaxed text-slate max-w-md mx-auto mb-12">
          Our platform is under active development. Join the waitlist to be the
          first to know when we launch.
        </p>

        {submitted ? (
          <div className="rounded-sm border border-gold-pale bg-white px-8 py-6">
            <p className="font-display text-2xl font-light text-navy mb-2">
              You&rsquo;re on the list
            </p>
            <p className="font-body text-sm text-slate">
              We&rsquo;ll be in touch at{" "}
              <span className="font-semibold text-navy">{email}</span> when
              we&rsquo;re ready.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-md flex-col items-center gap-4 sm:flex-row"
          >
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="waitlist-email"
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full flex-1 rounded-sm border border-gold-pale bg-white px-4 py-3 font-body text-sm text-navy placeholder:text-slate/50 outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-sm bg-gold px-8 py-3 font-body text-sm font-semibold tracking-wide text-navy transition-colors duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60 disabled:cursor-not-allowed sm:w-auto"
            >
              {submitting ? "Joining…" : "Join Waitlist"}
            </button>
          </form>
        )}

        {error && (
          <p className="mt-3 font-body text-sm text-red-600">{error}</p>
        )}
      </div>
    </section>
  );
}
