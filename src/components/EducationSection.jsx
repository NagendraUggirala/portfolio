import { motion, useReducedMotion } from "framer-motion";
import { CERTIFICATIONS_LIST, EDUCATION_LIST } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

export default function EducationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="section-surface-alt">
      <div className="sw">
        <SectionHeader
          label="Academic & Achievements"
          titleLead="Education &"
          titleAccent="Certifications"
        />

        <div className="edu-grid">
          <motion.div
            className="edu-col"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <h3 className="edu-col-title">Education</h3>
            <div className="edu-timeline">
              {EDUCATION_LIST.map((edu) => (
                <motion.div
                  key={edu.degree}
                  className="edu-item"
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                >
                  <div className="edu-dot" aria-hidden="true">
                    {edu.icon}
                  </div>
                  <div className="edu-content">
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <div className="edu-school">{edu.school}</div>
                    <p className="edu-details">{edu.details}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="edu-col"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
          >
            <h3 className="edu-col-title">Certifications</h3>
            <div className="cert-list">
              {CERTIFICATIONS_LIST.map((cert) => (
                <motion.div
                  key={cert.title}
                  className="cert-card"
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                >
                  <div className="cert-icon" aria-hidden="true">
                    {cert.icon}
                  </div>
                  <div className="cert-info">
                    <h4>{cert.title}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
