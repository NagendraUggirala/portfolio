import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CONTACT_LINKS } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/nagendrauggirala@gmail.com";

export default function ContactSection({ onToast }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = true;
    if (message.trim().length < 10) nextErrors.message = true;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      onToast("Please fill all fields correctly (message min 10 chars).", "error");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${name.trim()}`,
          _replyto: email.trim(),
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === "false") {
        throw new Error(data.message || "Email delivery failed");
      }

      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("track", "Contact");
      }

      onToast("Message sent to nagendrauggirala@gmail.com!", "success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      onToast(
        "Could not send right now. Please email nagendrauggirala@gmail.com directly.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-surface-base">
      <div className="sw">
        <SectionHeader label="Contact" titleLead="Let's" titleAccent="Connect" />

        <div className="cg">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <p className="ctx">
              Open to Full Stack Developer roles, SaaS product engineering, and Meta Ads lead generation engagements. Feel free to reach out for opportunities or collaborations.
            </p>
            <div className="cls">
              {CONTACT_LINKS.map((link) => (
                <motion.a
                  key={link.label}
                  className="cl"
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                >
                  <span className="clico" aria-hidden="true">
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
          >
            <form className="cform" onSubmit={handleSubmit} noValidate>
              <div className="fg">
                <label className="fl" htmlFor="fn">
                  Your Name
                </label>
                <input
                  className={`fi${errors.name ? " err" : ""}`}
                  id="fn"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  autoComplete="name"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                />
              </div>

              <div className="fg">
                <label className="fl" htmlFor="fe">
                  Email Address
                </label>
                <input
                  className={`fi${errors.email ? " err" : ""}`}
                  id="fe"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  autoComplete="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                />
              </div>

              <div className="fg">
                <label className="fl" htmlFor="fm">
                  Message
                </label>
                <textarea
                  className={`fta${errors.message ? " err" : ""}`}
                  id="fm"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Nagendra, I'd like to discuss…"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  minLength={10}
                />
              </div>

              <motion.button
                type="submit"
                className="fsub"
                disabled={submitting}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                {submitting ? "Sending…" : "Send Message"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
