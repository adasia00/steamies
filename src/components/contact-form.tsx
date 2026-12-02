"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export function ContactForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "This form preview is not connected to email. Your message has not been sent or stored.",
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Your name
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Email address
          <input
            autoComplete="email"
            name="email"
            required
            type="email"
          />
        </label>
      </div>
      <div className="form-grid">
        <label>
          Inquiry type
          <select defaultValue="" name="category" required>
            <option disabled value="">
              Choose a category
            </option>
            <option>General question</option>
            <option>Collaboration or partnership</option>
            <option>Media inquiry</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          Subject
          <input name="subject" required />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" required rows={6} />
      </label>
      <p className="contact-form-note">
        This contact form is a preview and isn’t connected to a mail service.
        Messages won’t be sent or stored.
      </p>
      <div className="contact-submit-row">
        <button className="button button-dark" type="submit">
          Send a note <span aria-hidden="true">↗</span>
        </button>
        <p aria-live="polite" className="form-result">
          {message}
        </p>
      </div>
    </form>
  );
}
