import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, Handshake, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with STEAMIES about general questions, collaborations, and partnerships.",
};

export default function ContactPage() {
  return (
    <main className="contact-page" id="main-content">
      <section className="contact-hero section-wrap">
        <div>
          <p className="eyebrow">We’re glad you’re here</p>
          <h1>Let’s build a healthy village.</h1>
          <p>
            Have a question, a collaboration idea, or a note for our team? We’re
            building STEAMIES one thoughtful step at a time.
          </p>
        </div>
        <div className="contact-hero-mark" aria-hidden="true">
          <Handshake size={58} strokeWidth={1.2} />
          <span>Rooted in faith.</span>
          <span>Grown with love.</span>
        </div>
      </section>

      <section className="contact-content section-wrap">
        <div className="contact-aside">
          <p className="eyebrow">Say hello</p>
          <h2>We’re listening.</h2>
          <p>
            We welcome questions, creative collaborations, and partnership
            conversations that help nurture bright futures.
          </p>
          <div className="contact-detail">
            <Mail aria-hidden="true" size={20} />
            <div>
              <span>Business email</span>
              <p>
                Not listed yet
                <small>We’ll share contact details here when available.</small>
              </p>
            </div>
          </div>
          <div className="contact-detail">
            <ArrowUpRight aria-hidden="true" size={20} />
            <div>
              <span>Social media</span>
              <p>
                Coming soon
                <small>Our social channels are still taking shape.</small>
              </p>
            </div>
          </div>
        </div>
        <div className="contact-form-wrap">
          <h2>Send us a note</h2>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
