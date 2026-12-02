"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

type FormSubmitResponse = {
  ok: boolean;
  message?: string;
  error?: string;
};

function isFormSubmitResponse(value: unknown): value is FormSubmitResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "ok" in value &&
    typeof value.ok === "boolean"
  );
}

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result: unknown = await response.json();

      if (!isFormSubmitResponse(result)) {
        throw new Error("The form service returned an unexpected response.");
      }

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Please try submitting again.");
      }

      setMessage(result.message || "Thanks for joining the STEAMIES family!");
      form.reset();
    } catch (error) {
      const details =
        error instanceof Error ? ` ${error.message}` : " Please try again.";
      setMessage(`We couldn't submit your email.${details}`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      action="https://formsubmit.app/f/42ruwqjzhg"
      className="newsletter-form"
      method="POST"
      onSubmit={handleSubmit}
    >
      <label className="visually-hidden" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        autoComplete="email"
        id="newsletter-email"
        name="email"
        placeholder="Your email address"
        required
        type="email"
      />
      <input
        aria-hidden="true"
        name="_gotcha"
        style={{ display: "none" }}
        tabIndex={-1}
        type="text"
      />
      <button
        aria-label="Join the STEAMIES newsletter"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Joining..." : "Join us"}
        <ArrowRight aria-hidden="true" size={17} />
      </button>
      <p className="form-note" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
