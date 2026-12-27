import React, { useState } from "react";
import axios from "axios";
import { ArrowUpRight } from "lucide-react";

const backend = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const message = data.get("message").trim();
    if (!name || !message) {
      setStatus("invalid");
      return;
    }
    if (!backend) {
      const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
      window.location.href = "mailto:info@axizpro.com?subject=Project%20inquiry&body=" + body;
      return;
    }
    setStatus("sending");
    try {
      await axios.post(backend + "/api/contact", {
        name, email, message, company: "", event_type: "",
      }, { timeout: 15000 });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="message-title" className="border-t border-white/10 bg-black px-6 py-20 text-white scroll-mt-20">
      <form onSubmit={submit} className="mx-auto max-w-3xl space-y-8">
        <h2 id="message-title" className="font-display text-3xl md:text-5xl uppercase">
          Send us a <span className="text-[#F05A26]">message</span>
        </h2>
        <fieldset disabled={status === "sending"} className="grid gap-8 md:grid-cols-2">
          <label>Your name
            <input required name="name" autoComplete="name" className="contact-field" />
          </label>
          <label>Email
            <input required type="email" name="email" autoComplete="email" className="contact-field" />
          </label>
          <label className="md:col-span-2">Message
            <textarea required name="message" rows={4} className="contact-field" />
          </label>
        </fieldset>
        <div className="flex flex-wrap items-center gap-5">
          <button type="submit" disabled={status === "sending"} className="btn-primary-axiz disabled:opacity-60">
            {!backend ? "Open email draft" : status === "sending" ? "Sending..." : "Send message"}
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <p role="status" className="text-sm text-white/75">
            {status === "invalid" && "Please enter your name and message."}
            {status === "sent" && "Thanks! Your message was sent."}
            {status === "error" && "Unable to send. Try again or email info@axizpro.com."}
            {!backend && status === "idle" && "Review and send your message in your email app."}
          </p>
        </div>
      </form>
    </section>
  );
}
