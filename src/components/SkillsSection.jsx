import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section-surface-base">
      <div className="sw">
        <SectionHeader
          label="Capabilities"
          titleLead="Technical"
          titleAccent="Skills"
        />

        <div className="skill-cards">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.article
              key={group.category}
              className="skill-card new-skill-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE_OUT }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <div className="skill-card-header">
                <span className="skill-ico">
                  <img src={group.icon} alt={group.alt} width={22} height={22} loading="lazy" />
                </span>
                <h3 className="skill-cat">{group.category}</h3>
              </div>

              <div className="skill-tags">
                {group.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
