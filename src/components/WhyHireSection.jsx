import { motion, useReducedMotion } from "framer-motion";
import { WHY_HIRE_ITEMS } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

function ValueIcon({ type }) {
  if (type === "code") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
      </svg>
    );
  }
  if (type === "chart") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 3 5-6" />
      </svg>
    );
  }
  if (type === "check") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    );
  }
  if (type === "bolt") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M13 2L3 14h7l-1 8 10-12h-7z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
    </svg>
  );
}

export default function WhyHireSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-hire" className="section-surface-alt">
      <div className="sw">
        <SectionHeader
          label="Value Proposition"
          titleLead="Why"
          titleAccent="Hire Me"
        />

        <div className="about-grid why-hire-grid">
          <motion.article
            className="about-card why-hire-card"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: EASE_OUT }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          >
            <h3>What You Can Expect</h3>
            <ul className="why-list">
              {WHY_HIRE_ITEMS.map((item) => (
                <li key={item.text}>
                  <span className="why-ico">
                    <ValueIcon type={item.icon} />
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
