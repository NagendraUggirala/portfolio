import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_DATA } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section-surface-alt">
      <div className="sw">
        <SectionHeader
          label={ABOUT_DATA.label}
          titleLead={ABOUT_DATA.titleLead}
          titleAccent={ABOUT_DATA.titleAccent}
        />

        <motion.p
          className="about-text"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          {ABOUT_DATA.summary}
        </motion.p>

        <div className="about-grid">
          {ABOUT_DATA.cards.map((card, idx) => (
            <motion.article
              key={card.title}
              className="about-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <h3>{card.title}</h3>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
