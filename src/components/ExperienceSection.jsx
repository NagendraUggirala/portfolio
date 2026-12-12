import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE_LIST } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section-surface-base">
      <div className="sw">
        <SectionHeader
          label="Professional Journey"
          titleLead="Work"
          titleAccent="Experience"
        />

        <div className="etl-wrapper" ref={timelineRef}>
          <div className="etl-rail" aria-hidden="true">
            <motion.div
              className="etl-rail-fill"
              style={{ scaleY: shouldReduceMotion ? 1 : lineScaleY }}
            />
          </div>

          <div className="etl">
            {EXPERIENCE_LIST.map((item, idx) => (
              <motion.article
                key={item.id}
                className="ei"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE_OUT }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              >
                <div className="edot" aria-hidden="true">
                  <svg viewBox="0 0 10 10">
                    <circle cx="5" cy="5" r="4" />
                  </svg>
                </div>

                <div className="ec">
                  <div className="eco">{item.company}</div>
                  <div className="ero">{item.roles}</div>

                  <div className="em">
                    <span className="ebadge">⏱ {item.duration}</span>
                    <span className="ebadge">📍 {item.location}</span>
                    <span className="ebadge">{item.type}</span>
                  </div>

                  <ul className="eal">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {item.tags?.length ? (
                    <div className="exp-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="ptch">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
